let tabs = [];
const handleMessages = async () => {
  tabs = await chrome.tabs.query({});
  chrome.runtime.sendMessage(tabs);
};

chrome.runtime.onMessage.addListener(handleMessages);
