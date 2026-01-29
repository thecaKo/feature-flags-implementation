import { fastify } from "fastify";
import { FlagRoutes } from "./routes/flag-routes";

export const app = fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "SYS:standard",
        ignore: "pid,hostname",
      },
    },
  },
});

app.register(FlagRoutes);
