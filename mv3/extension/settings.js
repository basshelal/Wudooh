/* Shared by the isolated content script and popup; no network access. */
(() => {
  const defaults = Object.freeze({enabled: true, font: 'Vazirmatn', size: 120, lineHeight: 170, customFont: ''});
  const bundledFonts = Object.freeze({"Vazirmatn": "Vazirmatn · وزیرمتن", "Amiri": "Amiri · أميري", "NotoNaskhArabic": "Noto Naskh Arabic", "NotoNastaliqUrdu": "Noto Nastaliq Urdu", "NotoSansArabic": "Noto Sans Arabic", "NotoKufiArabic": "Noto Kufi Arabic", "ScheherazadeNew": "Scheherazade New", "Lateef": "Lateef", "MarkaziText": "Markazi Text", "Cairo": "Cairo", "Tajawal": "Tajawal"});
  const fonts = ['Original', ...Object.keys(bundledFonts), 'system-ui', 'serif', 'Custom'];
  function normalize(value = {}) {
    return {
      customFont: typeof value.customFont === 'string' && /^[\p{L}\p{N} _-]{0,80}$/u.test(value.customFont) ? value.customFont.trim() : '',
      enabled: typeof value.enabled === 'boolean' ? value.enabled : defaults.enabled,
      font: fonts.includes(value.font) ? value.font : defaults.font,
      size: Number.isFinite(value.size) ? Math.min(250, Math.max(90, value.size)) : defaults.size,
      lineHeight: Number.isFinite(value.lineHeight) ? Math.min(300, Math.max(100, value.lineHeight)) : defaults.lineHeight,
    };
  }
  function effective(state, host) {
    const global = normalize(state.global);
    const result = normalize({...global, ...(state.sites?.[host] || {})});
    result.enabled = global.enabled && result.enabled;
    return result;
  }
  globalThis.Wudooh = Object.freeze({defaults, fonts, bundledFonts, normalize, effective});
})();
