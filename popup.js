const limitInput = document.getElementById("limit");
const closeBtn = document.getElementById("closeTabs");
const status = document.getElementById("status");

// Load saved limit
chrome.storage.sync.get("tabLimit", ({ tabLimit }) => {
  if (tabLimit) limitInput.value = tabLimit;
});

// Save limit when user changes it
limitInput.addEventListener("input", () => {
  const value = parseInt(limitInput.value);
  if (value > 0) {
    chrome.storage.sync.set({ tabLimit: value });
    status.textContent = `Limit set to ${value} tabs`;
  }
});

// Close extra tabs
closeBtn.addEventListener("click", async () => {
  const limit = parseInt(limitInput.value);

  if (!limit || limit < 1) {
    status.textContent = "Enter a valid tab limit";
    return;
  }


  const tabs = await chrome.tabs.query({ currentWindow: true });

  if (tabs.length <= limit) {
    status.textContent = "No extra tabs to close";
    return;
  }

  const extraTabs = tabs.slice(limit);
  const ids = extraTabs.map(tab => tab.id);

  chrome.tabs.remove(ids, () => {
    status.textContent = `Closed ${ids.length} tabs`;
  });
});
