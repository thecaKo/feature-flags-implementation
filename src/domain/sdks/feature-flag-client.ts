import { FlagDTO } from "../../core/types/flag-dto";
import { FeatureFlagClientConfig } from "../../core/types/sdk-config";

export class FeatureFlagClient {
  private serverUrl: string;
  private refreshInterval: number;
  private cache: Record<string, FlagDTO> = {};
  private isInitialized: boolean = false;
  private pollingTimer?: ReturnType<typeof setInterval>;

  constructor(config: FeatureFlagClientConfig) {
    this.serverUrl = config.serverUrl;
    this.refreshInterval = config.refreshInterval ?? 30000;
    this.cache = {};
    this.isInitialized = false;

    this.initialized();
  }

  private async initialized(): Promise<void> {
    try {
      await this.fetchFlags();
      this.isInitialized = true;
      this.startPolling();
    } catch (error) {
      console.log("Error starting SDK:", error);
    }
  }

  private async fetchFlags(): Promise<void> {
    try {
      const response = await fetch(`${this.serverUrl}/flags`);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const flags = (await response.json()) as FlagDTO[];

      const cache: Record<string, FlagDTO> = {};
      for (const flag of flags) {
        cache[flag.key] = flag;
      }

      this.cache = cache;

      console.log("Updated cache:", Object.keys(this.cache).length, "flags");
    } catch (error) {
      console.error("Error fetching flags:", error);
    }
  }

  startPolling() {
    setInterval(() => {
      this.fetchFlags();
    }, this.refreshInterval);
  }

  isEnabled(flagKey: string, fallback = false) {
    if (!this.cache[flagKey]) {
      console.warn(`Flag "${flagKey}" not found, callback called:`, fallback);
      return fallback;
    }

    const flag = this.cache[flagKey];

    return flag.enabled !== undefined ? flag.enabled : fallback;
  }

  getValue<T = unknown>(
    configKey: string,
    fallback: T | null = null,
  ): T | null {
    if (!this.cache[configKey]) {
      return fallback;
    }

    const flag = this.cache[configKey];

    return (flag.value as T | null) ?? fallback;
  }
}
