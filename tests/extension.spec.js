const { test, expect, chromium } = require('playwright/test');
const path = require('path');

test.describe('GTM Helper E2E Tests', () => {
  let browserContext;
  let extensionId;

  test.beforeAll(async () => {
    // Gegen das Paket testen: IGTM_EXT_PATH auf dist/ setzen (npm run build -- --no-zip).
    const extensionPath = process.env.IGTM_EXT_PATH || path.resolve(__dirname, '..');
    const userDataDir = ''; // leer = frisches Temp-Profil; im Projektordner scheitert Chromes SingletonLock auf Netzfreigaben

    browserContext = await chromium.launchPersistentContext(userDataDir, {
      headless: false,
      args: [
        `--disable-extensions-except=${extensionPath}`,
        `--load-extension=${extensionPath}`,
      ],
    });

    // Kein echtes Netz: Testseite und GTM-Loader kommen aus der Route.
    await browserContext.route('https://site.test/**', route => route.fulfill({
      contentType: 'text/html', body: '<!doctype html><title>site</title>' }));
    await browserContext.route('https://www.googletagmanager.com/**', route => route.fulfill({
      contentType: 'text/javascript', body: '' }));

    let [background] = browserContext.serviceWorkers();
    if (!background) background = await browserContext.waitForEvent('serviceworker');
    extensionId = background.url().split('/')[2];
  });

  test.afterAll(async () => {
    await browserContext.close();
  });

  test('should detect CookieBot CMP on a page', async () => {
    const page = await browserContext.newPage();
    await page.goto('https://site.test/');
    
    // Simuliere einen CookieBot Cookie
    await browserContext.addCookies([{
      name: 'CookieConsent',
      value: 'test-value',
      domain: 'site.test',
      path: '/'
    }]);

    // Popup öffnen
    const popupPage = await browserContext.newPage();
    await popupPage.goto(`chrome-extension://${extensionId}/popup.html`);
    await popupPage.waitForSelector('#hdng');

    // Prüfen, ob CMP Box sichtbar ist und CookieBot anzeigt
    const cmpBox = popupPage.locator('#show_detected_cmp');
    await expect(cmpBox).toBeVisible();
    const cmpName = await popupPage.textContent('#detected_cmp_name');
    expect(cmpName).toContain('CookieBot');
    
    await page.close();
    await popupPage.close();
  });

  test('should inject GTM script with parameters', async () => {
    const page = await browserContext.newPage();
    await page.goto('https://site.test/');

    // Einstellungen im localStorage der Seite setzen (wie die Extension es tut)
    await page.evaluate(() => {
      const settings = {
        igtm_Status: true,
        igtmGtmCode: '<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({\'gtm.start\':new Date().getTime(),event:\'gtm.js\'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=\'dataLayer\'?\'&l=\'+l:\'\';j.async=true;j.src=\'https://www.googletagmanager.com/gtm.js?id=\'+i+dl;f.parentNode.insertBefore(j,f);})(window,document,\'script\',\'dataLayer\',\'GTM-TEST\');</script>',
        igtmGtmAuth: 'auth123',
        igtmGtmPreview: 'env-1',
        igtmPos: 'head'
      };
      localStorage.setItem('igtm_settings', JSON.stringify(settings));
    });

    // Seite neu laden, damit das Content-Script greift
    await page.reload();

    // Prüfen, ob das Script im Head vorhanden ist und die Parameter enthält
    const scriptSrc = await page.evaluate(() => {
      const script = document.querySelector('script[src*="googletagmanager.com/gtm.js"]');
      return script ? script.src : null;
    });

    expect(scriptSrc).toContain('id=GTM-TEST');
    expect(scriptSrc).toContain('gtm_auth=auth123');
    expect(scriptSrc).toContain('gtm_preview=env-1');
    expect(scriptSrc).toContain('gtm_cookies_win=x');

    await page.close();
  });

  test('should inject the two-tag snippet with parameters', async () => {
    const page = await browserContext.newPage();
    await page.goto('https://site.test/');

    await page.evaluate(() => {
      localStorage.setItem('igtm_settings', JSON.stringify({
        igtm_Status: true,
        igtmGtmCode: '<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TEST"></script>\n'
          + '<script>\n  window.dataLayer = window.dataLayer || [];\n'
          + '  function gtag(){dataLayer.push(arguments);}\n  gtag(\'js\', new Date());\n</script>',
        igtmGtmAuth: 'auth123',
        igtmGtmPreview: 'env-1',
        igtmPos: 'head'
      }));
    });
    await page.reload();

    const result = await page.evaluate(() => {
      const script = document.querySelector('script[src*="googletagmanager.com/gtm.js"]');
      return {
        src: script ? script.src : null,
        first: window.dataLayer && window.dataLayer[0] ? window.dataLayer[0][0] : null,
      };
    });

    expect(result.src).toBe('https://www.googletagmanager.com/gtm.js?id=GTM-TEST'
      + '&gtm_auth=auth123&gtm_preview=env-1&gtm_cookies_win=x');
    expect(result.first).toBe('js');

    await page.close();
  });

  test('should expand a bare container ID to the current snippet', async () => {
    const popupPage = await browserContext.newPage();
    await popupPage.goto(`chrome-extension://${extensionId}/popup.html`);
    const field = popupPage.locator('#igtm_gtm_code');
    // Das Feld ist je nach Popup-Zustand eingeklappt; der blur-Handler greift trotzdem.
    await field.evaluate(el => { el.value = 'GTM-TEST'; el.dispatchEvent(new Event('blur')); });

    const value = await field.inputValue();
    expect(value).toContain('<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TEST"></script>');
    expect(value).toContain("gtag('js', new Date());");

    await popupPage.close();
  });
});
