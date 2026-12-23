const express = require('express');
const app = express();
const http = require('http');
const path = require('path');

const socket = require('socket.io');
const server = http.createServer(app);
const io = socket(server);

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', function(socket) {
    console.log('connected');

    socket.on('send-location', function(location) {
        io.emit('receive-location', {
            id: socket.id,
            ...location
        });
    });

    socket.on('disconnect', function() {
        io.emit('user-disconnected', socket.id);
    });
});
app.get("/", function(req, res) {
    res.render("index");
});

server.listen(3000);

