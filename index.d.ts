import type { Plugin } from "vite";

interface EnvCompatOptions {
  /** Minimum Node.js version range (semver). Default: ">=18.0.0" */
  nodeVersion?: string;
}

/**
 * Vite plugin for build-toolchain environment compatibility checks.
 * Validates Node.js version and platform requirements on dev-server start.
 */
declare function envCompat(options?: EnvCompatOptions): Plugin;

export default envCompat;
export = envCompat;
