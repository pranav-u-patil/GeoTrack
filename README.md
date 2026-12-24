
<p align="center">
  <img src="./assets/GeoTrack.png" alt="GeoTrack" width="800">
</p>

# GeoTrack

GeoTrack is a real-time, browser-based device location tracker. It uses the browser Geolocation API to collect location updates and Socket.IO to share those updates with every connected client on an interactive Leaflet map.

## Features

- Live device location tracking
- Real-time location updates between connected browsers
- Automatic marker updates for existing devices
- Automatic marker removal when a client disconnects
- OpenStreetMap tiles with Leaflet
- High-accuracy geolocation with a fallback to the India-wide default map view

## Tech Stack

| Technology | Why It Is Used |
| --- | --- |
| [Node.js](https://nodejs.org/) | Runs the server-side JavaScript application. |
| [Express](https://expressjs.com/) | Provides the web server and route for rendering the application. |
| [Socket.IO](https://socket.io/) | Sends real-time location updates and disconnect events between clients and the server. |
| [EJS](https://ejs.co/) | Renders the application's main HTML view. |
| [Leaflet](https://leafletjs.com/) | Displays the interactive map and location markers. |
| [OpenStreetMap](https://www.openstreetmap.org/) | Supplies the map tiles used by Leaflet. |

## Prerequisites

- Node.js 18 or newer
- npm
- A modern browser with Geolocation API support

Location access is usually most reliable in a secure browser context. Accessing the app through `http://localhost:3000` is supported by most browsers for local development; for a remote deployment, use HTTPS.

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/pranav-u-patil/GeoTrack.git
   cd GeoTrack
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## Running the App

Start the server:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in a browser. Allow the location permission prompt when requested.

To view multiple devices, open the app in another browser or device. Each connected browser appears as a separate marker. If you open GeoTrack in multiple tabs on the same browser, Socket.IO assigns each tab a separate connection ID.

## How It Works

1. The EJS view loads Leaflet, Socket.IO, and the custom browser script.
2. The browser requests a continuous location update through `navigator.geolocation.watchPosition()`.
3. The browser emits a `send-location` event containing latitude and longitude.
4. The Express server receives the event and broadcasts `receive-location` to all connected clients.
5. Each client creates or updates a marker using the Socket.IO connection ID.
6. When a client disconnects, the server emits `user-disconnected`, and other clients remove that client's marker.

## Socket.IO Events

| Event | Direction | Purpose |
| --- | --- | --- |
| `send-location` | Browser to server | Sends latitude and longitude |
| `receive-location` | Server to browser | Broadcasts a location and connection ID |
| `user-disconnected` | Server to browser | Identifies a disconnected connection |

## Project Structure

```text
.
|-- app.js                 # Express server and Socket.IO handlers
|-- views/
|   `-- index.ejs          # Main page template
|-- public/
|   |-- css/style.css      # Full-screen map styles
|   `-- js/script.js       # Map and geolocation client logic
|-- package.json
`-- README.md
```

## Troubleshooting

- **Location is not displayed:** Check that the browser has location permission for the site.
- **Port 3000 is unavailable:** Stop the process using that port or change `server.listen(3000)` in `app.js`.
- **Map tiles do not load:** Check your internet connection and browser network restrictions.
- **Map does not show remote users:** Confirm that the clients can reach the server and that WebSocket connections are not blocked by a firewall or reverse proxy.
