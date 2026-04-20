# vite-plugin-env-compat

Vite plugin for build-toolchain environment compatibility checks.

## Install

```bash
npm install -D vite-plugin-env-compat
```

## Usage

```typescript
import { defineConfig } from "vite";
import envCompat from "vite-plugin-env-compat";

export default defineConfig({
  plugins: [envCompat()],
});
```

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `nodeVersion` | `string` | `">=18.0.0"` | Minimum Node.js version (semver range) |

## What it does

On `vite dev` startup, the plugin logs a quick environment summary:

```
[env-compat] Node v20.11.0 on linux/x64 ✓
```

If your Node.js version is below the recommended range, you'll see a warning.

## License

MIT
