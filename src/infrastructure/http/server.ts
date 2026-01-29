import { app } from "./app";

app
  .listen({
    port: 9010,
    host: "0.0.0.0",
  })
  .then(() => {
    console.log("Server running on port 9010");
  });
