export interface DbConfig {
  url: string | undefined;
  isConfigured: boolean;
}

/**
 * Returns database configuration state without initializing an external driver.
 * Replace this stub with your ORM or driver client when connecting a real database.
 */
export function getDbConfig(): DbConfig {
  const url = process.env.DATABASE_URL;
  return {
    url,
    isConfigured: Boolean(url && url.trim().length > 0),
  };
}
