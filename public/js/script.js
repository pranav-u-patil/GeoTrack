const socket = io();

const map = L.map('map').setView([20.5937, 78.9629], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const markers = {};

if (navigator.geolocation) {
    navigator.geolocation.watchPosition(
        function(position) {
            const location = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude
            };

            socket.emit('send-location', location);
        },
        function(error) {
            console.error('Unable to retrieve location:', error.message);
        },
        {
            enableHighAccuracy: true,
            maximumAge: 0,
            timeout: 10000
        }
    );
}

socket.on('receive-location', function(location) {
    const position = [location.latitude, location.longitude];

    if (markers[location.id]) {
        markers[location.id].setLatLng(position);
    } else {
        markers[location.id] = L.marker(position).addTo(map);
    }

    map.setView(position, 16);
});

socket.on('user-disconnected', function(id) {
    if (markers[id]) {
        map.removeLayer(markers[id]);
        delete markers[id];
    }
});