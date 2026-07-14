const { Emitter } = require("@socket.io/redis-emitter");
const { createClient } = require("redis");

const redisClient = createClient({ url: "redis://localhost:6379" });

redisClient.connect().then(() => {
  const emitter = new Emitter(redisClient);

  emitter.emit("global-notice", "Hello from emitter!");

  emitter.to("room1").emit("room1-event", "Hello room1!");
});