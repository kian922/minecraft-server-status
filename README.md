# Minecraft Server Status

A static status page for Kian's SMP. In `ddos` or `cyberattack` mode, it shows the selected status briefly, then reveals a service update with a link to a longer story. Both are manually set fictional pranks and include a small prank cue.

## Change the status for everyone

Edit `script.js` and set `SERVER_STATUS` to one of:

- `"online"` — shows ONLINE without the prank label.
- `"offline"` — shows OFFLINE without the prank label.
- `"ddos"` — shows DDoS Attack, then a DDoS-themed update.
- `"cyberattack"` — shows Cyberattack, then a cyberattack-themed update.

For either prank mode, the Learn more link opens a matching story. Commit and push the change to `main` (or edit the file on GitHub). GitHub Pages deploys the updated page automatically; the status is shared by all visitors after deployment.

The server address is set by `SERVER_ADDRESS` in `script.js`.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server.
