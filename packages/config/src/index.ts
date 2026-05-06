export interface RuntimeConfig {
  apiPort: number;
  databaseUrl: string;
  redisUrl: string;
  localStorageRoot: string;
}

export function loadRuntimeConfig(env: NodeJS.ProcessEnv = process.env): RuntimeConfig {
  // 统一配置入口让 API、worker 和未来脚本共享同一套默认值，避免高风险连接串散落在业务代码里。
  return {
    apiPort: Number(env.API_PORT ?? 3000),
    databaseUrl: env.DATABASE_URL ?? "",
    redisUrl: env.REDIS_URL ?? "redis://localhost:6379",
    localStorageRoot: env.LOCAL_STORAGE_ROOT ?? "./storage"
  };
}
