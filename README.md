# Minecraft Server Status

A static status page for Kian's SMP. In `ddos` or `cyberattack` mode, it shows the selected status briefly, then reveals a service update. Only `cyberattack` mode opens a clearly labeled simulated database with fictional usernames and unusable placeholder passwords. No real credentials are stored or shown.

## Change the status for everyone

Edit `script.js` and set `SERVER_STATUS` to one of:

- `"online"` — shows ONLINE without the prank label.
- `"offline"` — shows OFFLINE without the prank label.
- `"ddos"` — shows DDoS Attack, then a DDoS-themed update and Learn more link. It does not open the database.
- `"cyberattack"` — shows Cyberattack, then a cyberattack-themed update and simulated database.

For either prank mode, the Learn more link opens a matching story. Commit and push the change to `main` (or edit the file on GitHub). GitHub Pages deploys the updated page automatically; the status is shared by all visitors after deployment.

The database is only a static prop: `FAKE_ONLY_001`, `DEMO_CREDENTIAL_ONLY`, and `NOT_A_REAL_PASSWORD` are not real passwords. The server address is set by `SERVER_ADDRESS` in `script.js`.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server.
