#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const command = args[0];

const COLORS = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
};

function log(message, color = 'reset') {
  console.log(`${COLORS[color]}${message}${COLORS.reset}`);
}

function findFile(names, cwd = process.cwd()) {
  for (const name of names) {
    const filePath = path.join(cwd, name);
    if (fs.existsSync(filePath)) {
      return filePath;
    }
  }
  return null;
}

function detectTailwindVersion(cwd = process.cwd()) {
  const packageJsonPath = path.join(cwd, 'package.json');
  if (!fs.existsSync(packageJsonPath)) return null;

  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
  const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };

  if (deps.tailwindcss) {
    const version = deps.tailwindcss.replace(/[\^~]/g, '');
    return version.startsWith('4') ? 4 : 3;
  }
  return null;
}

function initTailwindV4(cwd = process.cwd()) {
  // Find CSS file with @import "tailwindcss"
  const cssFiles = ['src/index.css', 'src/app.css', 'src/globals.css', 'app/globals.css', 'styles/globals.css'];
  
  for (const cssFile of cssFiles) {
    const filePath = path.join(cwd, cssFile);
    if (fs.existsSync(filePath)) {
      let content = fs.readFileSync(filePath, 'utf-8');
      
      if (content.includes('@import "tailwindcss"') || content.includes("@import 'tailwindcss'")) {
        if (content.includes('kitsune-ui')) {
          log('✓ kitsune-ui already configured in ' + cssFile, 'yellow');
          return true;
        }
        
        // Add @source after @import "tailwindcss"
        content = content.replace(
          /(@import\s+['"]tailwindcss['"];?)/,
          `$1\n@source "../node_modules/kitsune-ui";`
        );
        
        fs.writeFileSync(filePath, content);
        log('✓ Added @source to ' + cssFile, 'green');
        return true;
      }
    }
  }
  
  log('✗ Could not find CSS file with @import "tailwindcss"', 'red');
  log('  Please add manually to your CSS file:', 'yellow');
  log('  @source "../node_modules/kitsune-ui";', 'blue');
  return false;
}

function initTailwindV3(cwd = process.cwd()) {
  const configFiles = [
    'tailwind.config.js',
    'tailwind.config.ts',
    'tailwind.config.mjs',
    'tailwind.config.cjs',
  ];
  
  const configPath = findFile(configFiles, cwd);
  
  if (!configPath) {
    log('✗ Could not find tailwind.config file', 'red');
    log('  Please add manually to your tailwind.config.js content array:', 'yellow');
    log('  "./node_modules/kitsune-ui/**/*.js"', 'blue');
    return false;
  }
  
  let content = fs.readFileSync(configPath, 'utf-8');
  
  if (content.includes('kitsune-ui')) {
    log('✓ kitsune-ui already configured in ' + path.basename(configPath), 'yellow');
    return true;
  }
  
  // Try to add to content array
  const contentRegex = /(content\s*:\s*\[)([\s\S]*?)(\])/;
  const match = content.match(contentRegex);
  
  if (match) {
    const before = match[1];
    const items = match[2];
    const after = match[3];
    
    const newContent = `${before}${items}${items.trim() ? ',' : ''}\n    './node_modules/kitsune-ui/**/*.js',\n  ${after}`;
    content = content.replace(contentRegex, newContent);
    
    fs.writeFileSync(configPath, content);
    log('✓ Added content path to ' + path.basename(configPath), 'green');
    return true;
  }
  
  log('✗ Could not parse tailwind.config file', 'red');
  log('  Please add manually to content array:', 'yellow');
  log('  "./node_modules/kitsune-ui/**/*.js"', 'blue');
  return false;
}

function init() {
  log('\n🦊 Kitsune UI - Tailwind Configuration\n', 'blue');
  
  const version = detectTailwindVersion();
  
  if (!version) {
    log('✗ Tailwind CSS not found in package.json', 'red');
    log('  Please install Tailwind CSS first', 'yellow');
    process.exit(1);
  }
  
  log(`Detected Tailwind CSS v${version}`, 'blue');
  
  if (version === 4) {
    initTailwindV4();
  } else {
    initTailwindV3();
  }
  
  log('\n✓ Done! You can now use kitsune-ui components.\n', 'green');
}

function help() {
  console.log(`
🦊 Kitsune UI CLI

Commands:
  init    Configure Tailwind CSS to work with kitsune-ui

Usage:
  npx kitsune-ui init
`);
}

// Main
switch (command) {
  case 'init':
    init();
    break;
  case 'help':
  case '--help':
  case '-h':
    help();
    break;
  default:
    help();
}
