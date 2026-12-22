# MultiCam v2
Upload/replace the repository with these files. Render build command: `npm install`; start command: `npm start`.

## Configure background push
In a trusted Node.js environment run `npx web-push generate-vapid-keys`. In Render > service > Environment add `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, and `VAPID_SUBJECT` (for example `mailto:you@example.com`), then redeploy. On each device open the HTTPS site, connect, and tap Enable notifications.

Push is a notification that opens the app when tapped. The camera owner must open MultiCam, approve the request, and grant browser camera permission; a closed browser cannot start a camera. Notifications may be delayed by browser/OS battery settings.

This is a prototype, not production secure. Devices, subscriptions and requests are stored in memory and disappear on server restart. Room codes are not authentication. Add login/device authorization and a persistent database before relying on it. Configure a TURN relay for reliable WebRTC across restrictive networks. Bluetooth discovery is not implemented: Web Bluetooth is limited and cannot generally discover arbitrary phones/PCs. Use only devices you own or have permission to access.
