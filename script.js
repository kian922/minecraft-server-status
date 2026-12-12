// Set to "online", "offline", "ddos", or "cyberattack" for every visitor.
const SERVER_STATUS = "ddos";
const SERVER_ADDRESS = "kiansmp.play.hosting";

const STATUS_OPTIONS = {
  online: {
    label: "ONLINE",
    prank: false,
  },
  offline: {
    label: "OFFLINE",
    prank: false,
  },
  ddos: {
    label: "DDoS Attack",
    prank: true,
    summary: "The Minecraft server and website have been paused due to a DDoS attack.",
  },
  cyberattack: {
    label: "Cyberattack",
    prank: true,
    summary: "A cyberattack has disrupted access to the Minecraft server and website. Services are paused while the team checks things over.",
  },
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
const incidentSummary = document.getElementById("incidentSummary");
const detailsLink = document.getElementById("detailsLink");
const databaseDetailsLink = document.getElementById("databaseDetailsLink");
const fakeDatabase = document.getElementById("fakeDatabase");
const serverAddressText = document.getElementById("serverAddressText");
const copyAddress = document.getElementById("copyAddress");

card.classList.toggle("online", SERVER_STATUS === "online");
card.classList.toggle("attack", SERVER_STATUS === "ddos" || SERVER_STATUS === "cyberattack");
prankLabel.hidden = !selectedStatus.prank;
statusText.textContent = selectedStatus.label;
serverAddressText.textContent = SERVER_ADDRESS;

if (selectedStatus.prank) {
  incidentSummary.textContent = selectedStatus.summary;
  const storyUrl = `incident.html?type=${encodeURIComponent(SERVER_STATUS)}`;
  detailsLink.href = storyUrl;
  databaseDetailsLink.href = storyUrl;
  window.setTimeout(() => {
    document.querySelectorAll("[data-prank-hide]").forEach((element) => {
      element.hidden = true;
    });
    card.classList.add("prank-revealed");
    pageShell.classList.add("prank-revealed");
    brandMasthead.hidden = false;
    incidentNotice.hidden = false;

    if (SERVER_STATUS === "cyberattack") {
      window.setTimeout(() => {
        pageShell.classList.add("glitching");
        window.setTimeout(() => {
          incidentNotice.hidden = true;
          fakeDatabase.hidden = false;
          pageShell.classList.remove("glitching");
          pageShell.classList.add("database-revealed");
        }, 700);
      }, 3500);
    }
  }, 3000);
}

copyAddress.addEventListener("click", async () => {
  await navigator.clipboard.writeText(SERVER_ADDRESS);
  serverAddressText.textContent = "Copied!";
  window.setTimeout(() => {
    serverAddressText.textContent = SERVER_ADDRESS;
  }, 1200);
});
