#!/usr/bin/env node
/**
 * Zero-dependency GitHub Profile Auto-Sync script.
 * Reads projects.manifest.json + fetches public repositories from GitHub API,
 * then deterministically renders a single proportional HTML table into README.md.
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

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\r?\n/g, ' ')
    .trim();
}

function formatHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function buildAccessCell(project, publicRepoMap) {
  const lines = [];

  if (project.liveUrl) {
    lines.push(`<a href="${escapeHtml(project.liveUrl)}">${escapeHtml(formatHost(project.liveUrl))}</a>`);
  } else if (project.visibility === 'public' && project.repo) {
    const repoMeta = publicRepoMap.get(project.repo.toLowerCase());
    const repoUrl = repoMeta?.html_url || `https://github.com/${project.repo}`;
    lines.push(`<a href="${escapeHtml(repoUrl)}">Repository</a>`);
  }

  const subLinks = [];
  if (project.standaloneSimUrl) {
    subLinks.push(`<a href="${escapeHtml(project.standaloneSimUrl)}">3D Sim</a>`);
  }
  if (project.liveUrl && project.visibility === 'public' && project.repo) {
    const repoMeta = publicRepoMap.get(project.repo.toLowerCase());
    const repoUrl = repoMeta?.html_url || `https://github.com/${project.repo}`;
    subLinks.push(`<a href="${escapeHtml(repoUrl)}">Repo</a>`);
  }
  if (project.standaloneSimDocs) {
    subLinks.push(`<a href="${escapeHtml(project.standaloneSimDocs)}">3D Docs</a>`);
  }

  if (subLinks.length > 0) {
    lines.push(subLinks.join(' &middot; '));
  }

  return lines.join('<br />');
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

  const discoveredRepos = publicRepos.filter((repo) => {
    const shortName = repo.name.toLowerCase();
    const fullName = repo.full_name.toLowerCase();
    return !ignoredSet.has(shortName) && !manifestRepoSet.has(fullName);
  });

  const rows = [];

  for (const p of manifest.projects) {
    const access = buildAccessCell(p, publicRepoMap);
    const scope = p.program
      ? `${escapeHtml(p.summary)}<br /><sub>${escapeHtml(p.program)}</sub>`
      : escapeHtml(p.summary);
    rows.push(
      `    <tr>\n` +
      `      <td><strong>${escapeHtml(p.name)}</strong></td>\n` +
      `      <td><code>${escapeHtml(p.status)}</code></td>\n` +
      `      <td>${access}</td>\n` +
      `      <td>${scope}</td>\n` +
      `    </tr>`
    );
  }

  for (const repo of discoveredRepos) {
    const links = [];
    if (repo.homepage) {
      links.push(`<a href="${escapeHtml(repo.homepage)}">${escapeHtml(formatHost(repo.homepage))}</a>`);
      links.push(`<a href="${escapeHtml(repo.html_url)}">Repo</a>`);
    } else {
      links.push(`<a href="${escapeHtml(repo.html_url)}">Repository</a>`);
    }
    const desc = repo.description
      ? escapeHtml(repo.description)
      : 'Public repository indexed via GitHub API.';
    rows.push(
      `    <tr>\n` +
      `      <td><strong>${escapeHtml(repo.name)}</strong></td>\n` +
      `      <td><code>Public</code></td>\n` +
      `      <td>${links.join('<br />')}</td>\n` +
      `      <td>${desc}</td>\n` +
      `    </tr>`
    );
  }

  const publicCount = publicRepos.filter((r) => !ignoredSet.has(r.name.toLowerCase())).length;
  const manifestPublicCount = manifest.projects.filter((p) => p.visibility === 'public').length;
  const indexedPublic = publicRepos.length > 0 ? publicCount : manifestPublicCount;

  const tableHtml = [
    '<table width="100%">',
    '  <thead>',
    '    <tr>',
    '      <th align="left" width="18%">Project</th>',
    '      <th align="left" width="15%">Status</th>',
    '      <th align="left" width="24%">Access</th>',
    '      <th align="left" width="43%">Scope</th>',
    '    </tr>',
    '  </thead>',
    '  <tbody>',
    ...rows,
    '  </tbody>',
    '</table>',
    '',
    `<sub>Auto-synced from <code>projects.manifest.json</code> + GitHub API - ${manifest.projects.length + discoveredRepos.length} projects indexed (${indexedPublic} public repos)</sub>`,
  ].join('\n');

  return `${START_MARKER}\n${tableHtml}\n${END_MARKER}`;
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
