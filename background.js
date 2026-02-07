chrome.tabs.onCreated.addListener(async () => {
  const result = await chrome.storage.sync.get("tabLimit");

  // User never set a limit → stay silent
  if (!result.tabLimit) return;

  const tabLimit = Number(result.tabLimit);
  const tabs = await chrome.tabs.query({});

  if (tabs.length > tabLimit) {
    chrome.notifications.create({
      type: "basic",
      iconUrl: "icon.png",
      title: "Too many tabs",
      message: `You have ${tabs.length} tabs open. Limit is ${tabLimit}.`
    });
  }
});
