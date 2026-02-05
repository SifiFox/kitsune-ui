#!/usr/bin/env node

// Skip if installing in the package itself (development)
if (!process.env.INIT_CWD || process.env.INIT_CWD === process.cwd()) {
  process.exit(0);
}

console.log(`
\x1b[34m🦊 Kitsune UI installed!\x1b[0m

\x1b[33mTo configure Tailwind CSS, run:\x1b[0m
   \x1b[36mnpx kitsune-ui init\x1b[0m

Or manually add to your config:
- Tailwind v4: \x1b[32m@source "../node_modules/kitsune-ui";\x1b[0m
- Tailwind v3: \x1b[32m"./node_modules/kitsune-ui/**/*.js"\x1b[0m in content array
`);
