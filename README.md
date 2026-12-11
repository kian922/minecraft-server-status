# Minecraft Server Status

A static status page for Kian's SMP. The prank label is visible on the page.

## Change the status for everyone

Edit `script.js` and set `SERVER_ONLINE` to `true` when the server is online, or `false` when it's offline. Commit and push the change to `main` (or edit the file on GitHub). GitHub Pages deploys the updated page automatically. The displayed status is shared by all visitors once the deployment finishes; it is not saved separately in each visitor's browser.

The server address is set by `SERVER_ADDRESS` in the same file. Update that constant if the address changes.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server.
