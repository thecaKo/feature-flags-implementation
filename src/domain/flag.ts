export class Flag {
  constructor(
    private key: string,
    private enabled: boolean,
  ) {}

  activate() {
    this.enabled = true;
  }

  deactivate() {
    this.enabled = false;
  }

  get stats() {
    return `${this.key}: ${this.enabled}`;
  }
}
