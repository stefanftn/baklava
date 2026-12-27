#!/usr/bin/env node
// Checks the content files. Exits with 1 when something is wrong.
import { loadContent } from './lib.mjs';
const errors = [];
try { loadContent(); } catch (e) { errors.push(e.message); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Content is valid');
