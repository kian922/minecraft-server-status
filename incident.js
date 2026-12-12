const INCIDENT_STORIES = {
  ddos: {
    title: "What happened to the server?",
    lead: "A sudden surge of traffic crowded the gateway to KianSMP, so the admins paused the portal for a little while.",
    section: "The story so far",
    first: "Just as players were heading back to their builds, an enormous crowd arrived at once. The server's front gate couldn't keep up, so the world was marked temporarily unavailable while the admins checked the connection.",
    second: "The team is keeping an eye on things and will share another update when the portal is ready to open again.",
  },
  cyberattack: {
    title: "A cyberattack disrupted KianSMP",
    lead: "In this KianSMP story, an outside cyberattack interrupted access to the server and its status page.",
    section: "What happened",
    first: "The disruption began while players were exploring the world. The admins paused access to the public gateway while they reviewed the situation and worked to bring services back safely.",
    second: "The fictional incident is contained in this story. The team will share another update when the portal is ready to open again.",
  },
};

const storyType = new URLSearchParams(window.location.search).get("type");
const story = INCIDENT_STORIES[storyType] || INCIDENT_STORIES.ddos;

document.title = `${story.title} | KianSMP`;
document.getElementById("incidentTitle").textContent = story.title;
document.getElementById("incidentLead").textContent = story.lead;
document.getElementById("storyTitle").textContent = story.section;
document.getElementById("storyParagraphOne").textContent = story.first;
document.getElementById("storyParagraphTwo").textContent = story.second;
