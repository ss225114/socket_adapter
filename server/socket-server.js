const { createServer } = require("http");
const { Server } = require("socket.io");
const { createClient } = require("redis");
const { createAdapter } = require("@socket.io/redis-adapter");

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: "http://localhost:5173" }
});

const pubClient = createClient({ url: "redis://localhost:6379" });
const subClient = pubClient.duplicate();

Promise.all([pubClient.connect(), subClient.connect()]).then(() => {
  io.adapter(createAdapter(pubClient, subClient));

//   const mainAdapter = io.of("/").adapter;
//   mainAdapter.on("create-room", (room) => {
//     console.log(`[main] Room created: ${room}`);
//   });
//   mainAdapter.on("join-room", (room, id) => {
//     console.log(`[main] Socket ${id} joined ${room}`);
//   });

//   io.of("/admin").on("connection", (socket) => {
//     console.log(`Admin socket connected: ${socket.id}`);
//     socket.join("admin-room");
//   });

//   const adminAdapter = io.of("/admin").adapter;
//   adminAdapter.on("create-room", (room) => {
//     console.log(`[admin] Room created: ${room}`);
//   });
//   adminAdapter.on("join-room", (room, id) => {
//     console.log(`[admin] Socket ${id} joined ${room}`);
//   });

  io.on("connection", (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("join-room", (room) => {
      socket.join(room);
      console.log(`${socket.id} joined room ${room}`);
    });

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  // Optional: listen for server-side emissions
  io.on("hello", (msg) => {
    console.log("Server-side received:", msg);
  });
});

httpServer.listen(3000, () => {
  console.log("Socket.IO server listening on port 3000");
});