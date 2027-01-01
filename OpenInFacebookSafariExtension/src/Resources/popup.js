// Fills the popup from _locales/, keeping the English in popup.html as the fallback.
const api = globalThis.browser ?? globalThis.chrome;
for (const [id, key] of [["title", "popup_title"], ["body", "popup_body"]]) {
  const text = api?.i18n?.getMessage(key);
  if (text) document.getElementById(id).textContent = text;
}
