import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { FlagDTO } from "../../../core/types/flag-dto";
import { FlagController } from "../services/flag-controller";
export async function FlagRoutes(app: FastifyInstance) {
  const controller = new FlagController();
  app.get("/flags", (req, res) => controller.getAll(req, res));
  app.get(
    "/flags/:key",
    (req: FastifyRequest<{ Params: { key: string } }>, res: FastifyReply) =>
      controller.getByKey(req, res),
  );
  app.put(
    "/flags",
    (req: FastifyRequest<{ Body: Partial<FlagDTO> }>, res: FastifyReply) =>
      controller.update(req, res),
  );
  app.post(
    "/flags",
    (req: FastifyRequest<{ Body: FlagDTO }>, res: FastifyReply) =>
      controller.create(req, res),
  );
}
