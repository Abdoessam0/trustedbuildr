import {promises as fs} from 'fs';
import type {Dirent} from 'fs';
import path from 'path';

type LinkMatch = {
  start: number;
  end: number;
  updated: string;
};

const ROOT = path.resolve(__dirname, '..');
const APP_DIR = path.join(ROOT, 'app');
const COMPONENTS_DIR = path.join(ROOT, 'components');
const ALLOWLIST_PATH = path.join(__dirname, 'link-allowlist.json');

type AllowList = Set<string>;

async function readAllowList(): Promise<AllowList> {
  try {
    const raw = await fs.readFile(ALLOWLIST_PATH, 'utf8');
    const data = JSON.parse(raw) as string[];
    return new Set(data.map(normalizePath));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return new Set();
    }
    throw error;
  }
}

async function collectRoutes(dir: string, urlSegments: string[] = [], collected: Set<string> = new Set()): Promise<Set<string>> {
  let entries: Dirent[];
  try {
    entries = await fs.readdir(dir, {withFileTypes: true});
  } catch (error) {
    return collected;
  }

  const hasPage = entries.some((entry) => entry.isFile() && /^page\.(tsx|ts|jsx|js|mdx)$/.test(entry.name));
  const hasRoute = entries.some((entry) => entry.isFile() && /^route\.(ts|js)$/.test(entry.name));

  if (hasPage || hasRoute) {
    collected.add('/' + urlSegments.join('/'));
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const isSegmentGroup = entry.name.startsWith('(') && entry.name.endsWith(')');
    const nextDir = path.join(dir, entry.name);
    const nextSegments = isSegmentGroup ? urlSegments : [...urlSegments, entry.name];
    await collectRoutes(nextDir, nextSegments, collected);
  }

  return collected;
}

function createRouteRegex(pattern: string): RegExp {
  if (pattern === '/' || pattern === '') {
    return /^\/$/;
  }

  const segments = pattern.split('/').filter(Boolean);
  let regex = '^';

  for (const segment of segments) {
    if (segment.startsWith('[[...') && segment.endsWith(']]')) {
      regex += '(?:\\/.*)?';
    } else if (segment.startsWith('[...') && segment.endsWith(']')) {
      regex += '\\/.+';
    } else if (segment.startsWith('[') && segment.endsWith(']')) {
      regex += '\\/[^/]+';
    } else {
      regex += '\\/' + segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
  }

  regex += '\\/?$';
  return new RegExp(regex);
}

async function listFiles(dir: string): Promise<string[]> {
  const files: string[] = [];
  let entries: Dirent[];
  try {
    entries = await fs.readdir(dir, {withFileTypes: true});
  } catch (error) {
    return files;
  }

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules') continue;
      const nested = await listFiles(fullPath);
      files.push(...nested);
    } else if (/\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

function normalizePath(input: string): string {
  if (input === '#') return '#';
  return input.replace(/\/+$/, '') || '/';
}

function isInternalLink(value: string): boolean {
  return value.startsWith('/') && !value.startsWith('//');
}

function disableTag(tag: string, tagName: string): string {
  let updated = tag.replace(/href\s*=\s*(["'])([^"']+)\1/, 'href="#"');

  if (!/aria-disabled=/i.test(updated)) {
    updated = updated.replace(/\/?>$/, (closing) => ` aria-disabled="true"${closing}`);
  }

  const classAttrRegex = /(className|class)\s*=\s*(["'])([^"']*)\2/;
  const classMatch = updated.match(classAttrRegex);
  if (classMatch) {
    const existing = classMatch[3];
    const classes = new Set(existing.split(/\s+/).filter(Boolean));
    classes.add('cursor-not-allowed');
    classes.add('opacity-60');
    const newClassValue = Array.from(classes).join(' ');
    const replacement = `${classMatch[1]}=${classMatch[2]}${newClassValue}${classMatch[2]}`;
    updated = updated.replace(classMatch[0], replacement);
  } else {
    const attrName = tagName === 'a' ? 'className' : 'className';
    updated = updated.replace(/\/?>$/, (closing) => ` ${attrName}="cursor-not-allowed opacity-60"${closing}`);
  }

  return updated;
}

async function processFile(filePath: string, routeRegexes: RegExp[], allowList: AllowList): Promise<boolean> {
  const original = await fs.readFile(filePath, 'utf8');
  const matches: LinkMatch[] = [];
  const tagRegex = /<(Link|a)\b[^>]*?href\s*=\s*(["'])([^"']+)\2[^>]*?>/g;
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(original)) !== null) {
    const tagName = match[1];
    const hrefValue = match[3];

    if (!isInternalLink(hrefValue)) continue;
    if (hrefValue === '#') continue;

    const pathPart = normalizePath(hrefValue.split(/[?#]/)[0]);
    if (allowList.has(pathPart)) continue;

    const isValid = routeRegexes.some((regex) => regex.test(pathPart));
    if (isValid) continue;

    const start = match.index;
    const end = start + match[0].length;
    const currentTag = match[0];
    const updatedTag = disableTag(currentTag, tagName);

    matches.push({start, end, updated: updatedTag});
  }

  if (matches.length === 0) {
    return false;
  }

  let updatedContent = original;
  for (let i = matches.length - 1; i >= 0; i--) {
    const {start, end, updated} = matches[i];
    updatedContent = `${updatedContent.slice(0, start)}${updated}${updatedContent.slice(end)}`;
  }

  await fs.writeFile(filePath, updatedContent, 'utf8');
  console.log(`Neutralized ${matches.length} link(s) in ${path.relative(ROOT, filePath)}`);
  return true;
}

async function main() {
  const allowList = await readAllowList();
  const routePatterns = await collectRoutes(APP_DIR);
  const routeRegexes = Array.from(routePatterns).map(createRouteRegex);

  if (!allowList.has('/')) {
    allowList.add('/'); // treat site root as valid
  }

  const filesToCheck = [
    ...(await listFiles(APP_DIR)),
    ...(await listFiles(COMPONENTS_DIR)),
  ];

  let changes = 0;
  for (const file of filesToCheck) {
    const modified = await processFile(file, routeRegexes, allowList);
    if (modified) changes += 1;
  }

  if (changes === 0) {
    console.log('No broken static links found.');
  } else {
    console.log(`Updated ${changes} file(s).`);
  }
}

main().catch((error) => {
  console.error('Failed to neutralize links:', error);
  process.exit(1);
});
