export class Config {
  static isDev(): boolean {
    return process.env.ENV === "develop";
  }

  static requireEnv<T>(key: string): T {
    const value = process.env[key];
    if (!value) {
      throw new Error(`Missing environment variable: ${key}`);
    }

    return value as T;
  }
}
