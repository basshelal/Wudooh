/* Wudooh Renewed. Text is processed locally and never interpreted as HTML. */
(() => {
  const {effective} = Wudooh;
  const host = location.hostname;
  const arabic = /\p{Script_Extensions=Arabic}/u;
  const skip = 'script,style,noscript,textarea,input,select,option,pre,code,kbd,samp,svg,math,[contenteditable]:not([contenteditable="false"]),[role="textbox"],[data-wudooh-ignore]';
  const protectedDescendants = 'textarea,input,select,pre,code,kbd,samp,[contenteditable]:not([contenteditable="false"]),[role="textbox"]';
  const tracked = new Map();
  let settings, observer, scheduled = false;
  const pending = new Set();
  const faces = new Map();

  function restore(element, record) {
    for (const property of ['font-size', 'line-height', 'font-family']) {
      // Preserve changes the website made after Wudooh applied its styling.
      if (element.style.getPropertyValue(property) !== record.applied[property]) continue;
      const old = record.original[property];
      if (old.value) element.style.setProperty(property, old.value, old.priority);
      else element.style.removeProperty(property);
    }
  }
  function clear() {
    observer?.disconnect();
    for (const [element, record] of tracked) restore(element, record);
    tracked.clear();
    pending.clear();
  }
  function eligible(element) {
    return element instanceof HTMLElement && !element.closest(skip) && !element.querySelector(protectedDescendants) &&
      [...element.childNodes].some(node => node.nodeType === Node.TEXT_NODE && arabic.test(node.data));
  }
  function apply(element, baseline) {
    if (!element.isConnected || !eligible(element)) return;
    if (tracked.has(element)) return;
    const computed = baseline || getComputedStyle(element);
    const original = {};
    for (const property of ['font-size', 'line-height', 'font-family']) {
      original[property] = {value: element.style.getPropertyValue(property), priority: element.style.getPropertyPriority(property)};
    }
    const size = parseFloat(computed.fontSize) * settings.size / 100;
    element.style.setProperty('font-size', `${size}px`, 'important');
    element.style.setProperty('line-height', String(settings.lineHeight / 100), 'important');
    if (settings.font !== 'Original') {
      const name = settings.font === 'Custom' ? `"${settings.customFont || 'sans-serif'}"` : Object.hasOwn(Wudooh.bundledFonts, settings.font) ? `"Wudooh ${settings.font}"` : settings.font;
      element.style.setProperty('font-family', `${name}, ${computed.fontFamily}`, 'important');
    }
    const applied = {};
    for (const property of Object.keys(original)) applied[property] = element.style.getPropertyValue(property);
    tracked.set(element, {original, applied});
  }
  function scan(root) {
    if (!root.isConnected) return;
    if (root.nodeType === Node.TEXT_NODE) { if (root.parentElement) apply(root.parentElement); return; }
    if (!(root instanceof HTMLElement) || root.closest(skip)) return;
    const elements = [root];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
      acceptNode: element => element.matches(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    while (walker.nextNode()) elements.push(walker.currentNode);
    // Read before writing, so a parent's larger font cannot compound into children.
    const candidates = elements.filter(element => !tracked.has(element) && eligible(element)).map(element => {
      const computed = getComputedStyle(element);
      return [element, {fontSize: computed.fontSize, fontFamily: computed.fontFamily}];
    });
    for (const [element, baseline] of candidates) apply(element, baseline);
  }

  function observe() {
    observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') pending.add(record.target.parentElement);
        else if (record.type === 'attributes') pending.add(record.target);
        else { pending.add(record.target); for (const node of record.addedNodes) pending.add(node); }
      }
      const relevant = records.some(record => record.type === 'attributes' || record.removedNodes.length ||
        arabic.test(record.type === 'characterData' ? (record.target.data + (record.oldValue || '')) : [...record.addedNodes].map(node => node.textContent).join('')));
      if (!relevant) { pending.clear(); return; }
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(() => {
          scheduled = false;
          // Restore the baseline before measuring new/changed descendants. This
          // prevents inherited font sizes from growing on dynamic websites.
          clear();
          if (settings.enabled) scan(document.body);
          if (settings.enabled) observer.observe(document.body, observation);
        });
      }
    });
    observer.observe(document.body, observation);
  }
  const observation = {subtree: true, childList: true, characterData: true, characterDataOldValue: true, attributes: true, attributeFilter: ['contenteditable', 'role']};
  async function refresh(state) {
    clear();
    settings = effective(state, host);
    if (!settings.enabled || !document.body) return;
    if (Object.hasOwn(Wudooh.bundledFonts, settings.font) && !faces.has(settings.font)) {
      const name = settings.font;
      const face = new FontFace(`Wudooh ${name}`, `url("${chrome.runtime.getURL(`fonts/${name}.ttf`)}")`);
      faces.set(name, face);
      document.fonts.add(face);
      face.load().catch(() => { faces.delete(name); });
    }
    scan(document.body);
    observe();
  }
  let revision = 0;
  async function reload() {
    const current = ++revision;
    const {state = {}} = await chrome.storage.local.get('state');
    if (current === revision) await refresh(state);
  }
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.state) reload();
  });
  chrome.runtime.onMessage.addListener((message, sender, respond) => {
    if (message?.type === 'wudooh:context') respond({hostname: host});
  });
  reload().catch(console.error);
})();
