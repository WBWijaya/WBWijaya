#!/usr/bin/env node
/**
 * Zero-dependency GitHub Profile Auto-Sync script.
 * Reads projects.manifest.json + fetches public repositories from GitHub API,
 * then deterministically updates the AUTO-SYNC:PROJECTS block in README.md.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT_DIR, 'projects.manifest.json');
const README_PATH = path.join(ROOT_DIR, 'README.md');

const START_MARKER = '<!-- AUTO-SYNC:PROJECTS:START -->';
const END_MARKER = '<!-- AUTO-SYNC:PROJECTS:END -->';

async function fetchPublicRepos(owner) {
  const url = `https://api.github.com/users/${encodeURIComponent(owner)}/repos?per_page=100&type=owner&sort=updated`;
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': `${owner}-profile-sync`,
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(url, { headers });
    if (!res.ok) {
      console.warn(`[sync-profile] GitHub API returned ${res.status}; continuing with manifest only.`);
      return [];
    }
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    // Defense-in-depth: strictly allow only non-private, non-fork, non-archived public repos
    return data.filter((repo) => repo && repo.private === false && !repo.fork && !repo.archived);
  } catch (err) {
    console.warn(`[sync-profile] GitHub API unavailable (${err.message}); continuing with manifest only.`);
    return [];
  }
}

function escapeCell(value) {
  return String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

function formatHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function buildAccessLinks(project, publicRepoMap) {
  const links = [];

  if (project.liveUrl) {
    links.push(`[Live · ${formatHost(project.liveUrl)}](${project.liveUrl})`);
  }

  if (project.standaloneSimUrl) {
    links.push(`[3D Sim](${project.standaloneSimUrl})`);
  }

  if (project.visibility === 'public' && project.repo) {
    const repoMeta = publicRepoMap.get(project.repo.toLowerCase());
    const repoUrl = repoMeta?.html_url || `https://github.com/${project.repo}`;
    links.push(`[Repo](${repoUrl})`);
  } else if (project.visibility === 'private') {
    links.push('`Private Repo`');
  }

  if (project.standaloneSimDocs) {
    links.push(`[3D Docs](${project.standaloneSimDocs})`);
  }

  return links.join(' · ');
}

function renderSectionTable(title, projects, publicRepoMap) {
  if (projects.length === 0) return '';
  const lines = [
    title,
    '| Project | Access | Scope & Status |',
    '| :--- | :--- | :--- |',
  ];

  for (const p of projects) {
    const access = buildAccessLinks(p, publicRepoMap);
    const desc = p.program
      ? `\`${p.status}\` — ${escapeCell(p.summary)} (\`${escapeCell(p.program)}\`)`
      : `\`${p.status}\` — ${escapeCell(p.summary)}`;
    lines.push(`| **${escapeCell(p.name)}** | ${access} | ${desc} |`);
  }

  return lines.join('\n');
}

function renderAutoSyncBlock(manifest, publicRepos) {
  const publicRepoMap = new Map(
    publicRepos.map((repo) => [repo.full_name.toLowerCase(), repo])
  );

  const ignoredSet = new Set(
    (manifest.ignoredPublicRepos || []).map((name) => name.toLowerCase())
  );
  const manifestRepoSet = new Set(
    manifest.projects
      .filter((p) => p.repo)
      .map((p) => p.repo.toLowerCase())
  );

  const groups = {
    LIVE: manifest.projects.filter((p) => p.category === 'LIVE'),
    CERT: manifest.projects.filter((p) => p.category === 'CERT'),
    DEV: manifest.projects.filter((p) => p.category === 'DEV'),
    LAB: manifest.projects.filter((p) => p.category === 'LAB'),
  };

  const discoveredRepos = publicRepos.filter((repo) => {
    const shortName = repo.name.toLowerCase();
    const fullName = repo.full_name.toLowerCase();
    return !ignoredSet.has(shortName) && !manifestRepoSet.has(fullName);
  });

  const sections = [
    renderSectionTable('#### `LIVE` Primary Production', groups.LIVE, publicRepoMap),
    renderSectionTable('#### `CERT` Certified AI Capstone (Live Demo)', groups.CERT, publicRepoMap),
    renderSectionTable('#### `DEV` In Development', groups.DEV, publicRepoMap),
    renderSectionTable('#### `LAB` Experimental — Design, AI & 3D Lab', groups.LAB, publicRepoMap),
  ].filter(Boolean);

  if (discoveredRepos.length > 0) {
    const autoLines = [
      '#### `AUTO` Newly Discovered Public Repositories',
      '| Repository | Access | Description |',
      '| :--- | :--- | :--- |',
    ];
    for (const repo of discoveredRepos) {
      const accessParts = [`[Repo](${repo.html_url})`];
      if (repo.homepage) {
        accessParts.unshift(`[Live · ${formatHost(repo.homepage)}](${repo.homepage})`);
      }
      const desc = repo.description ? escapeCell(repo.description) : 'Public repository indexed via GitHub API.';
      autoLines.push(`| **${escapeCell(repo.name)}** | ${accessParts.join(' · ')} | \`Public\` — ${desc} |`);
    }
    sections.push(autoLines.join('\n'));
  }

  const publicCount = publicRepos.filter((r) => !ignoredSet.has(r.name.toLowerCase())).length;
  const manifestPublicCount = manifest.projects.filter((p) => p.visibility === 'public').length;
  const indexedPublic = publicRepos.length > 0 ? publicCount : manifestPublicCount;

  sections.push(
    `<sub>Auto-synced from <code>projects.manifest.json</code> + GitHub Public API · Indexed entries: <code>${manifest.projects.length}</code> · Public project repos: <code>${indexedPublic}</code></sub>`
  );

  return `${START_MARKER}\n${sections.join('\n\n')}\n${END_MARKER}`;
}

async function main() {
  const manifestRaw = fs.readFileSync(MANIFEST_PATH, 'utf8');
  const manifest = JSON.parse(manifestRaw);
  const readmeRaw = fs.readFileSync(README_PATH, 'utf8');

  const startIdx = readmeRaw.indexOf(START_MARKER);
  const endIdx = readmeRaw.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing or invalid markers (${START_MARKER} ... ${END_MARKER}) in README.md`);
  }

  const publicRepos = await fetchPublicRepos(manifest.owner);
  const renderedBlock = renderAutoSyncBlock(manifest, publicRepos);

  const nextReadme =
    readmeRaw.slice(0, startIdx) +
    renderedBlock +
    readmeRaw.slice(endIdx + END_MARKER.length);

  if (nextReadme !== readmeRaw) {
    fs.writeFileSync(README_PATH, nextReadme, 'utf8');
    console.log('[sync-profile] README.md updated successfully.');
  } else {
    console.log('[sync-profile] README.md is already up to date.');
  }
}

main().catch((err) => {
  console.error('[sync-profile] Error:', err);
  process.exit(1);
});
