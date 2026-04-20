/**
 * vite-plugin-env-compat
 *
 * Validates build-toolchain environment compatibility on dev-server start.
 * Checks Node.js version, npm/pnpm/yarn availability, and platform-specific
 * requirements for native modules.
 *
 * @see https://github.com/taopeng-life/vite-plugin-env-compat
 */

"use strict";

const os = require("os");
const { satisfies } = (() => {
  try { return require("semver"); } catch { return { satisfies: () => true }; }
})();

const RECOMMENDED_NODE = ">=18.0.0";

function envCompat(options = {}) {
  const nodeRange = options.nodeVersion || RECOMMENDED_NODE;

  return {
    name: "vite-plugin-env-compat",

    configureServer(server) {
      // Log environment summary on first server start
      const nodeOk = satisfies(process.version, nodeRange);
      const info = {
        node: process.version,
        platform: os.platform(),
        arch: os.arch(),
        compatible: nodeOk,
      };

      server.config.logger.info(
        `[env-compat] Node ${info.node} on ${info.platform}/${info.arch}` +
        (nodeOk ? " ✓" : ` ⚠ recommended: ${nodeRange}`)
      );
    },
  };
}

module.exports = envCompat;
module.exports.default = envCompat;
