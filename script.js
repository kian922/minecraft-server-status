const card = document.getElementById("statusCard");
const toggle = document.getElementById("statusToggle");
const statusText = document.getElementById("statusText");
const toggleHint = document.getElementById("toggleHint");
const copyAddress = document.getElementById("copyAddress");

let isOnline = localStorage.getItem("minecraftServerStatus") === "online";

function renderStatus() {
  card.classList.toggle("online", isOnline);
  toggle.setAttribute("aria-checked", String(isOnline));
  statusText.textContent = isOnline ? "ONLINE" : "OFFLINE";
  toggleHint.textContent = isOnline ? "Set server offline" : "Set server online";
  localStorage.setItem("minecraftServerStatus", isOnline ? "online" : "offline");
}

toggle.addEventListener("click", () => {
  isOnline = !isOnline;
  renderStatus();
});

copyAddress.addEventListener("click", async () => {
  const address = "play.craftandchaos.net";
  await navigator.clipboard.writeText(address);
  const original = copyAddress.childNodes[0].textContent;
  copyAddress.childNodes[0].textContent = " Copied! ";
  window.setTimeout(() => {
    copyAddress.childNodes[0].textContent = original;
  }, 1200);
});

renderStatus();
