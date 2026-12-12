# Minecraft Server Status

A static status page for Kian's SMP. In `ddos` prank mode, it shows the PRANK label and “DDoS Attack” for three seconds. Then the server details disappear and a KianSMP-branded pause notice appears on a green background. The PRANK label remains pinned at the top while scrolling.

## Change the status for everyone

Edit `script.js` and set `SERVER_STATUS` to one of:

- `"online"` — shows ONLINE without the prank label.
- `"offline"` — shows OFFLINE without the prank label.
- `"ddos"` — shows DDoS Attack with the PRANK label, then reveals the pause notice after three seconds.

Commit and push the change to `main` (or edit the file on GitHub). GitHub Pages deploys the updated page automatically. The displayed status is shared by all visitors once the deployment finishes; it is not saved separately in each visitor's browser.

The server address is set by `SERVER_ADDRESS` in the same file. Update that constant if the address changes.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server.
