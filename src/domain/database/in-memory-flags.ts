import { FlagDTO } from "../../core/types/flag-dto";

export class InMemoryFlags {
  public items: FlagDTO[] = [];

  fetchAll() {
    return this.items;
  }

  findByKey(key: string) {
    return this.items.find((item) => (item.key = key));
  }

  create(data: FlagDTO) {
    this.items.push(data);
  }

  update(data: Partial<FlagDTO>) {
    if (!data.key) {
      return;
    }

    const flag = this.findByKey(data.key);
    if (!flag) {
      return null;
    }

    Object.assign(flag, data);

    return flag;
  }
}
