// Set to "online", "offline", or "ddos"; this controls the status for every visitor.
const SERVER_STATUS = "offline";
const SERVER_ADDRESS = "kiansmp.play.hosting";

const STATUS_OPTIONS = {
  online: { label: "ONLINE", prank: false },
  offline: { label: "OFFLINE", prank: false },
  ddos: { label: "DDoS Attack", prank: true },
};

const selectedStatus = STATUS_OPTIONS[SERVER_STATUS];
if (!selectedStatus) {
  throw new Error(`Unknown SERVER_STATUS: ${SERVER_STATUS}`);
}

const card = document.getElementById("statusCard");
const pageShell = document.getElementById("pageShell");
const prankLabel = document.getElementById("prankLabel");
const brandMasthead = document.getElementById("brandMasthead");
const statusText = document.getElementById("statusText");
const incidentNotice = document.getElementById("incidentNotice");
const serverAddressText = document.getElementById("serverAddressText");
const copyAddress = document.getElementById("copyAddress");

card.classList.toggle("online", SERVER_STATUS === "online");
card.classList.toggle("attack", SERVER_STATUS === "ddos");
prankLabel.hidden = !selectedStatus.prank;
statusText.textContent = selectedStatus.label;
serverAddressText.textContent = SERVER_ADDRESS;

if (SERVER_STATUS === "ddos") {
  window.setTimeout(() => {
    document.querySelectorAll("[data-prank-hide]").forEach((element) => {
      element.hidden = true;
    });
    card.classList.add("prank-revealed");
    pageShell.classList.add("prank-revealed");
    brandMasthead.hidden = false;
    incidentNotice.hidden = false;
  }, 3000);
}

copyAddress.addEventListener("click", async () => {
  await navigator.clipboard.writeText(SERVER_ADDRESS);
  serverAddressText.textContent = "Copied!";
  window.setTimeout(() => {
    serverAddressText.textContent = SERVER_ADDRESS;
  }, 1200);
});
