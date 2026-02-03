const button = document.querySelector("button");

const filename = "tab-exported";

const handleMessages = (data) => {
  console.log(data);
  fileDownload(data, filename);
};

const fileDownload = (data, filename) => {
  const blob = new Blob([JSON.stringify(data)], { type: "text/json" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

button.addEventListener("click", () => {
  chrome.runtime.sendMessage("button clicked");
});

chrome.runtime.onMessage.addListener(handleMessages);


