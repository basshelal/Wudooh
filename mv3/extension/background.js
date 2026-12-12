chrome.runtime.onInstalled.addListener(async () => {
  const {state} = await chrome.storage.local.get('state');
  if (!state) await chrome.storage.local.set({state: {global: {enabled: true, font: 'Vazirmatn', size: 120, lineHeight: 170}, sites: {}}});
});
