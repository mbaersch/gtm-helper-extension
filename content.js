(function() {

  function loadSettings() {
    try {
      let settings = localStorage.getItem("igtm_settings");
      return settings ? JSON.parse(settings) : {};
    } catch (e) {
      return {}; 
    }
  }
  
  function withEnvParams(code, settings) {
    if (!settings.igtmGtmAuth && !settings.igtmGtmPreview) return code;
    var authParam = settings.igtmGtmAuth ? "&gtm_auth=" + settings.igtmGtmAuth : "";
    var previewParam = settings.igtmGtmPreview ? "&gtm_preview=" + settings.igtmGtmPreview : "";
    var params = authParam + previewParam + "&gtm_cookies_win=x";

    // 1. Statische URL (z.B. id=GTM-XXXX)
    code = code.replace(/(googletagmanager\.com\/gtm\.js\?id=[A-Z0-9-]+)/g, function(match) {
      return match + params;
    });
    // 2. Dynamisches Snippet (z.B. id='+i oder id="+i)
    return code.replace(/(googletagmanager\.com\/gtm\.js\?id=)(['"]\+i)/g, function(match, p1, p2) {
      return p1 + p2 + "+'" + params + "'";
    });
  }

  function injectPastedGtmCode(gtmCode, settings) {
    var target = (settings.igtmPos === "body") ? document.body : document.head;
    if (!target) return;

    // Ohne Tags: reiner JS-Code (alte Snippets, gespeicherte Einstellungen).
    if (!/<script/i.test(gtmCode)) {
      var inline = document.createElement("script");
      inline.textContent = withEnvParams(gtmCode, settings);
      target.appendChild(inline);
      return;
    }

    // Mit Tags (u. a. Googles aktuelles Snippet: <script async src> + Inline-Teil) jedes Tag
    // einzeln nachbauen. Parameter erst nach dem Parsen anhängen: "&gtm..." im Attribut-Text
    // liefe sonst durch die HTML-Entity-Auflösung ("&gt").
    var parsed = new DOMParser().parseFromString(gtmCode, "text/html");
    parsed.querySelectorAll("script").forEach(function(orig) {
      var script = document.createElement("script");
      Array.prototype.forEach.call(orig.attributes, function(a) {
        script.setAttribute(a.name, a.value);
      });
      if (orig.hasAttribute("src")) {
        script.src = withEnvParams(orig.getAttribute("src"), settings);
      } else {
        script.textContent = withEnvParams(orig.textContent, settings);
      }
      target.appendChild(script);
    });
  }

  function hideContainerQuality() {
    var stl = document.createElement("span");
    stl.innerHTML = '<style>div[data-ng-if="::ctrl.isTagHealthEnabled"]{display:none}</style>';
    document.body.appendChild(stl);
  }

  function pushToDataLayer(vars) {
    var code = "window.dataLayer = window.dataLayer || []; window.dataLayer.push(" + JSON.stringify(vars) + ");";
    var script = document.createElement("script");
    script.type = "text/javascript";
    script.textContent = code;
    document.head.appendChild(script);
  }
  
  function addExtraScript(scode) {
    var script = document.createElement("script");
    script.type = "text/javascript";
    script.textContent = scode;
    document.head.appendChild(script);
  }
  
  // Ausführung der Funktionen je nach Einstellungen  
  (function() {
    var settings = loadSettings();
    if (settings.hideQuality) 
      hideContainerQuality();

    // Wenn mindestens eine der Optionen aktiviert ist, wird der entsprechende Code injiziert:
    if (settings.igtm_Status || settings.igtmAddInit || settings.igtmAddCode) {
      if (settings.igtmAddCode && settings.igtmCode) {
        addExtraScript(settings.igtmCode);
      }
      if (settings.igtmAddInit && settings.igtmInit) {
        try {
          var initObj = JSON.parse(settings.igtmInit);
          pushToDataLayer(initObj);
        } catch(e) {
          console.error("Error parsing object for dataLayer. Please provide a valid JSON string: ", e);
        }
      }
      if (settings.igtmGtmCode && settings.igtm_Status) {
        injectPastedGtmCode(settings.igtmGtmCode, settings);
      }
    }
     
  })();
})();
