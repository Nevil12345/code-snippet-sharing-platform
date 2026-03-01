const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app); 

// Allow the React app to communicate with this server
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173", // Vite's default port
        methods: ["GET", "POST"]
    }
});

// Our In-Memory "Database"
const roomCodeState = {}; 

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Helper function to broadcast the user count to a specific room
    const emitUserCount = (roomId) => {
        const room = io.sockets.adapter.rooms.get(roomId);
        const count = room ? room.size : 0;
        io.to(roomId).emit('user-count', count);
    };

    socket.on('join-room', (roomId) => {
        socket.join(roomId);
        
        if (roomCodeState[roomId]) {
            socket.emit('code-update', roomCodeState[roomId]);
        }
        
        // Broadcast updated user count when someone joins
        emitUserCount(roomId);
    });

    socket.on('code-change', ({ roomId, code }) => {
        roomCodeState[roomId] = code;
        socket.to(roomId).emit('code-update', code);
    });

    // 'disconnecting' fires right before the user actually leaves the room
    socket.on('disconnecting', () => {
        socket.rooms.forEach(roomId => {
            if (roomId !== socket.id) {
                // Wait a split second for the user to officially leave, then recount
                setTimeout(() => emitUserCount(roomId), 10);
            }
        });
    });

    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log(`Socket server running on port ${PORT}`);
});