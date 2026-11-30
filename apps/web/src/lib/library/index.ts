import { DEAL_TOOLS } from '@insightginie/calculators/deals';
import { canonical } from '@insightginie/seo';
import tools from './tools.json';

export type LibraryTool = {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  url: string;
};

export async function getLibraryTools(): Promise<LibraryTool[]> {
  return [
    ...tools,
    ...DEAL_TOOLS.map((t) => ({
      id: t.id,
      title: t.title,
      category: 'Calculators',
      subcategory: t.category,
      url: canonical(t.path),
    })),
  ];
}

import knowledge from './knowledge.json';
export type KnowledgeArticle = (typeof knowledge)[number];
export async function getKnowledgeArticles(): Promise<KnowledgeArticle[]> {
  return knowledge;
}
// Slug helpers for the library tool detail pages (/library/tools/[slug]/).
const PATH_HOSTS = new Set(['github.com', 'gitlab.com', 'bitbucket.org', 'sourceforge.net', 'codeberg.org']);
const TWO_PART_TLDS = new Set(['co', 'com', 'org', 'net', 'gov', 'ac', 'edu']);

// Slugs that collide across tools; the id number disambiguates them.
// Derived from tools.json (774 entries, 774 unique slugs).
const SLUG_OVERRIDES: Record<string, string> = {"AI-5": "heretic-5", "AI-52": "claude-52", "AI-85": "codebase-memory-mcp-85", "AaaS-8": "midjourney-8", "AaaS-9": "pollinations-9", "AaaS-21": "huggingface-21", "AaaS-24": "nvidia-24", "AaaS-30": "claude-30", "AaaS-32": "google-32", "AaaS-43": "huggingface-43", "AaaS-45": "heretic-45", "Data-1": "apache-1", "Data-8": "apache-8", "Data-9": "apache-9", "Data-14": "apache-14", "Data-15": "apache-15", "Data-16": "apache-16", "Data-17": "apache-17", "Data-26": "turbovec-26", "Data-29": "apache-29", "Data-30": "google-30", "Data-37": "turbovec-37", "Data-46": "apache-46", "Dev-12": "codebase-memory-mcp-12", "Dev-20": "skills-20", "Dev-21": "github-21", "Media-26": "google-26", "Media-44": "adobe-44", "Media-49": "midjourney-49", "Media-50": "pollinations-50", "Media-65": "adobe-65", "Media-77": "github-77", "Media-80": "google-80", "Security-7": "trivy-7", "Security-16": "kali-16", "Security-18": "google-18", "Security-19": "kali-19", "Security-20": "sourceforge-20", "Security-48": "sourceforge-48", "Security-50": "kali-50", "Security-52": "steampowered-52", "Security-53": "steampowered-53", "Security-54": "steampowered-54", "Security-58": "steampowered-58", "Security-63": "nvidia-63", "Security-72": "kali-72", "Security-75": "kali-75", "Security-81": "web-check-81", "Security-82": "web-check-82", "Security-115": "kali-115", "Security-135": "kali-135", "Security-147": "trivy-147", "Security-148": "github-148", "Skill-10": "skills-10"};

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'tool';
}

function baseSlug(url: string): string {
  let host = '';
  let path = '';
  try {
    const parsed = new URL(url);
    host = (parsed.hostname || '').toLowerCase().replace(/^www\./, '');
    path = parsed.pathname.replace(/^\/+|\/+$/g, '');
  } catch {
    return 'tool';
  }
  if (PATH_HOSTS.has(host) && path) {
    const segs = path.split('/').filter(Boolean);
    if (host === 'sourceforge.net' && segs[0] === 'projects' && segs.length > 1) {
      return slugify(segs[1]);
    }
    return slugify(segs[segs.length - 1]);
  }
  const parts = host.split('.');
  let name = parts[0] ?? 'tool';
  if (parts.length >= 3 && TWO_PART_TLDS.has(parts[parts.length - 2])) name = parts[parts.length - 3];
  else if (parts.length >= 2) name = parts[parts.length - 2];
  return slugify(name);
}

export function toolSlug(tool: LibraryTool): string {
  return SLUG_OVERRIDES[tool.id] ?? baseSlug(tool.url);
}

export function toolName(tool: LibraryTool): string {
  return toolSlug(tool)
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

