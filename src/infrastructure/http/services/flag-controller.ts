import { FastifyRequest, FastifyReply } from "fastify";
import { InMemoryFlags } from "../../../domain/database/in-memory-flags";
import { FlagService } from "./flag-service";
import { FlagDTO } from "../../../core/types/flag-dto";

const flagRepo = new InMemoryFlags();
const flagService = new FlagService(flagRepo);

export class FlagController {
  async getAll(req: FastifyRequest, res: FastifyReply) {
    const flags = flagService.getAllFlags();
    return res.send(flags);
  }

  async getByKey(
    req: FastifyRequest<{ Params: { key: string } }>,
    res: FastifyReply,
  ) {
    const { key } = req.params;
    const flag = flagService.getFlagByKey(key);

    if (!flag) {
      return res.status(404).send({ message: "flag not found" });
    }

    return res.send(flag);
  }

  async update(
    req: FastifyRequest<{
      Body: Partial<FlagDTO>;
    }>,
    res: FastifyReply,
  ) {
    try {
      const data = req.body;
      const updatedFlag = flagService.updateFlag(data);
      return res.send(updatedFlag);
    } catch (error: any) {
      return res.status(400).send({ message: error.message });
    }
  }

  async create(
    req: FastifyRequest<{
      Body: FlagDTO;
    }>,
    res: FastifyReply,
  ) {
    try {
      const data = req.body;
      const result = flagService.createFlag(data);
      return res.send(result);
    } catch (error: any) {
      return res.status(400).send({ message: error.message });
    }
  }
}
