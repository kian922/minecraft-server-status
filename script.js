// Set this value, then publish the site so every visitor sees the same status.
const SERVER_ONLINE = false;
const SERVER_ADDRESS = "kiansmp.play.hosting";

const card = document.getElementById("statusCard");
const statusText = document.getElementById("statusText");
const serverAddressText = document.getElementById("serverAddressText");
const copyAddress = document.getElementById("copyAddress");

card.classList.toggle("online", SERVER_ONLINE);
statusText.textContent = SERVER_ONLINE ? "ONLINE" : "OFFLINE";
serverAddressText.textContent = SERVER_ADDRESS;

copyAddress.addEventListener("click", async () => {
  await navigator.clipboard.writeText(SERVER_ADDRESS);
  serverAddressText.textContent = "Copied!";
  window.setTimeout(() => {
    serverAddressText.textContent = SERVER_ADDRESS;
  }, 1200);
});
