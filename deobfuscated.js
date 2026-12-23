console.log("Extension: Inject.js loaded. The bridge is active.");
window.AutomationExtensionReady = true;
window.__SPLUKAPP_EXT__ = {
  version: "1.0.1"
};
window.sendTaskToExtension = function (e) {
  window.postMessage({
    source: "0x_mW3R9k",
    type: "0x_xK2D8e",
    payload: e
  }, "*");
};