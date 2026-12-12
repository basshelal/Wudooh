const $ = id => document.getElementById(id);
let state, host = '', queue = Promise.resolve();
const controls = ['font', 'size', 'lineHeight', 'customFont'];
function current() { return Wudooh.effective(state, $('scope').value === 'site' ? host : ''); }
function render() {
  const value = current();
  for (const key of controls) $(key).value = value[key];
  $('enabled').checked = Wudooh.normalize(state.global).enabled;
  $('sizeValue').value = `${value.size}%`;
  $('lineHeightValue').value = `${(value.lineHeight / 100).toFixed(2)}×`;
  $('customFontField').hidden = value.font !== 'Custom';
  $('sample').style.fontFamily = value.font === 'Original' ? 'serif' : value.font === 'Custom' ? `"${value.customFont}", sans-serif` : value.font;
  $('sample').style.fontSize = `${19 * value.size / 100}px`;
  $('sample').style.lineHeight = value.lineHeight / 100;
  const site = host ? Wudooh.effective(state, host) : null;
  $('siteToggle').textContent = site?.enabled ? 'Pause on this site' : 'Enable on this site';
  $('siteToggle').disabled = !host || !Wudooh.normalize(state.global).enabled;
  $('scope').options[1].disabled = !host;
  $('siteName').textContent = host || 'Open a regular webpage for per-site controls.';
}
function save(mutate) {
  queue = queue.then(async () => {
    const stored = await chrome.storage.local.get('state');
    state = stored.state || {};
    state.sites ||= {};
    mutate(state);
    await chrome.storage.local.set({state});
    render();
    $('status').textContent = 'Saved · applied to open pages';
  }).catch(error => { $('status').textContent = `Could not save: ${error.message}`; });
  return queue;
}
async function init() {
  state = (await chrome.storage.local.get('state')).state || {};
  try {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    const response = await chrome.tabs.sendMessage(tab.id, {type: 'wudooh:context'}, {frameId: 0});
    if (typeof response?.hostname === 'string') host = response.hostname;
  } catch { /* Restricted browser page. Global controls still work. */ }
  if (host && state.sites?.[host]) $('scope').value = 'site';
  render();
  $('scope').addEventListener('change', render);
  for (const key of controls) $(key).addEventListener(key === 'customFont' ? 'change' : 'input', () => {
    const value = ['font', 'customFont'].includes(key) ? $(key).value : Number($(key).value);
    const scope = $('scope').value;
    save(next => {
      if (scope === 'site') next.sites[host] = {...next.sites[host], [key]: value};
      else next.global = {...Wudooh.normalize(next.global), [key]: value};
    });
  });
  $('enabled').addEventListener('change', () => {
    const enabled = $('enabled').checked;
    save(next => { next.global = {...Wudooh.normalize(next.global), enabled}; });
  });
  $('siteToggle').addEventListener('click', () => save(next => {
    next.sites[host] = {...next.sites[host], enabled: !Wudooh.effective(next, host).enabled};
  }));
  $('reset').addEventListener('click', () => {
    const scope = $('scope').value;
    save(next => { if (scope === 'site') delete next.sites[host]; else next.global = {...Wudooh.defaults}; });
  });
}
init().catch(error => { $('status').textContent = `Could not load settings: ${error.message}`; });
