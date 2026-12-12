# Minecraft Server Status

A static status page for Kian's SMP. In `ddos` mode it shows the DDoS Attack status briefly, then reveals a longer service update. The page carries a small prank cue; the incident story is made up.

## Change the status for everyone

Edit `script.js` and set `SERVER_STATUS` to one of:

- `"online"` — shows ONLINE without the prank label.
- `"offline"` — shows OFFLINE without the prank label.
- `"ddos"` — shows DDoS Attack with a small prank cue, then reveals the update and Learn more link after three seconds.

Commit and push the change to `main` (or edit the file on GitHub). GitHub Pages deploys the updated page automatically. The displayed status is shared by all visitors once the deployment finishes; it is not saved separately in each visitor's browser.

The server address is set by `SERVER_ADDRESS` in the same file. Update that constant if the address changes.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server.
