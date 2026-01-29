import { FlagDTO } from "../../../core/types/flag-dto";
import { InMemoryFlags } from "../../../domain/database/in-memory-flags";

export class FlagService {
  constructor(private repository: InMemoryFlags) {}

  getAllFlags(): FlagDTO[] {
    return this.repository.fetchAll();
  }

  getFlagByKey(key: string): FlagDTO | undefined {
    return this.repository.findByKey(key);
  }

  updateFlag(data: Partial<FlagDTO>): FlagDTO | null {
    if (!data.key) {
      throw new Error("you need to pass a new key");
    }

    const updatedFlag = this.repository.update(data);
    if (!updatedFlag) {
      throw new Error(`flag not found`);
    }

    return updatedFlag;
  }

  createFlag(data: FlagDTO) {
    const result = this.repository.create(data);
    return result;
  }
}
