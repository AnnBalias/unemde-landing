(function (global) {
  function pickLang(supported, fallback) {
    var candidates = [];
    try {
      if (navigator.languages && navigator.languages.length) {
        candidates = candidates.concat(Array.prototype.slice.call(navigator.languages));
      }
      if (navigator.language) candidates.push(navigator.language);
    } catch (e) {}

    for (var i = 0; i < candidates.length; i++) {
      var primary = String(candidates[i] || "")
        .toLowerCase()
        .split(/[-_]/)[0];
      if (supported.indexOf(primary) !== -1) return primary;
    }
    return fallback;
  }

  function localizedPath(page, supported, fallback) {
    return "/" + pickLang(supported, fallback) + "/" + page;
  }

  global.unemdeLocale = {
    pickLang: pickLang,
    localizedPath: localizedPath,
  };
})(typeof window !== "undefined" ? window : globalThis);
