# Minecraft Server Status

A static status page for Kian's SMP. In `ddos` prank mode, it shows a small “just a prank” cue and “DDoS Attack” for three seconds, then reveals a KianSMP-styled notice with a link to a longer made-up story. The detail page keeps the fiction disclosure understated but clear: no real attack happened.

## Change the status for everyone

Edit `script.js` and set `SERVER_STATUS` to one of:

- `"online"` — shows ONLINE without the prank label.
- `"offline"` — shows OFFLINE without the prank label.
- `"ddos"` — shows DDoS Attack with the small prank cue, then reveals the fictional pause notice and details link after three seconds.

Commit and push the change to `main` (or edit the file on GitHub). GitHub Pages deploys the updated page automatically. The displayed status is shared by all visitors once the deployment finishes; it is not saved separately in each visitor's browser.

The server address is set by `SERVER_ADDRESS` in the same file. Update that constant if the address changes.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server.
