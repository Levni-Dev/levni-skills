// Pin the plugin's MCP server to the latest @levni/levni on npm and raise
// the plugin version to match. Prints the new version, or nothing if current.
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const latest = execSync('npm view @levni/levni version', { encoding: 'utf8' }).trim();
if (!/^\d+\.\d+\.\d+$/.test(latest)) throw new Error(`unexpected npm version: ${latest}`);

const mcpPath = '.mcp.json';
const mcp = JSON.parse(readFileSync(mcpPath, 'utf8'));
const args = mcp.mcpServers.levni.args;
const i = args.findIndex((a) => a.startsWith('@levni/levni@'));
if (i < 0) throw new Error('no pinned @levni/levni in .mcp.json');
if (args[i] === `@levni/levni@${latest}`) process.exit(0);
args[i] = `@levni/levni@${latest}`;
writeFileSync(mcpPath, JSON.stringify(mcp, null, 2) + '\n');

const pluginPath = '.claude-plugin/plugin.json';
const plugin = JSON.parse(readFileSync(pluginPath, 'utf8'));
plugin.version = latest;
writeFileSync(pluginPath, JSON.stringify(plugin, null, 2) + '\n');

const readme = readFileSync('README.md', 'utf8').replace(/@levni\/levni@\d+\.\d+\.\d+/g, `@levni/levni@${latest}`);
writeFileSync('README.md', readme);
console.log(latest);
