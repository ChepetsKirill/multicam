# MultiCam Web (starter)

A small browser-based prototype:
- Open the app on your main Android phone and choose **View cameras**.
- Open the same site on another Android phone or Windows PC and choose **Share this camera**.
- Enter the same private room code on each device.
- The camera device asks for browser camera permission and shows a local preview.
- The viewer can request a feed from each listed camera.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm start
```

Open `http://localhost:3000` on the computer running the server.

For testing on other devices, deploy the app to a host that supports Node.js and WebSockets.
Camera access requires HTTPS (or localhost). Use the same HTTPS URL on every device.

## Important production work

This is a starter, not a finished production service:
1. Add account authentication and strong, expiring pairing codes. The room code is not a substitute for authentication.
2. Add a TURN server (for example, coturn or a managed WebRTC TURN provider). STUN alone will not connect reliably across every carrier/router.
3. Add rate limits, room authorization, logging controls, abuse prevention, and secure deployment settings.
4. Configure HTTPS/WSS and restrict allowed origins.
5. Test on the exact Android browsers and Windows browsers you plan to use.
6. Add reconnect handling and device removal controls before relying on it.

## Browser limitations

- A camera-sharing tab generally must remain open and active. Android may pause camera access when the browser is backgrounded or the phone sleeps.
- The browser will show a camera permission prompt. This app does not hide camera use or bypass permissions.
- Video uses WebRTC peer-to-peer when possible. A TURN relay may carry video when direct connections are blocked.
- The current starter has no recording, audio, stealth mode, or access to cameras without permission.
- Use only devices you own or have explicit permission to use, and tell people who may be in view.

## Architecture

`server.js` serves the web page and relays WebRTC signaling over WebSockets. The video itself is sent with WebRTC, not through the signaling server.
