// Types for the Worker's bindings (assets now; D1, R2 and secrets in later phases).
// `Env` is generated from wrangler.jsonc and .dev.vars by `npm run cf-typegen`
// into worker-configuration.d.ts. Rerun it after changing either file.
export type Bindings = Env;

export type AppEnv = { Bindings: Bindings };
