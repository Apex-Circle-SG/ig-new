// Detail pages for every library tool: /library/tools/<slug>/ — one static page per tool, generated from tools.json.
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getLibraryTools } from '../../../../lib/library';
import { toolSlug, toolName } from '../../../../lib/library/tool-slugs';
import type { LibraryTool } from '../../../../lib/library';
import descriptions from '../../../../lib/library/tool-descriptions.json';
import styles from '../../library.module.css';

type Props = { params: Promise<{ slug: string }> };

type ToolDescription = { title?: string | null; description?: string | null };
const toolDescriptions = descriptions as Record<string, ToolDescription>;

function findTool(tools: LibraryTool[], slug: string) {
  return tools.find((tool) => tool.url.startsWith('http') && toolSlug(tool) === slug);
}

function toolDescription(tool: LibraryTool) {
  const fetched = toolDescriptions[tool.id]?.description;
  if (fetched) return fetched;
  return `${toolName(tool)} is listed in the InsightGinie Library under ${tool.category} / ${tool.subcategory}. Visit the official site to learn more.`;
}

export async function generateStaticParams() {
  const tools = await getLibraryTools();
  return tools
    .filter((tool) => tool.url.startsWith('http'))
    .map((tool) => ({ slug: toolSlug(tool) }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const tools = await getLibraryTools();
  const tool = findTool(tools, slug);
  if (!tool) return {};
  return {
    title: `${toolName(tool)} — ${tool.subcategory} · ${tool.category} | InsightGinie Library`,
    description: toolDescription(tool),
    alternates: { canonical: `/library/tools/${slug}/` },
  };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tools = await getLibraryTools();
  const tool = findTool(tools, slug);
  if (!tool) notFound();
  const name = toolName(tool);
  const description = toolDescription(tool);
  const domain = tool.url.replace(/^https?:\/\//i, '').replace(/\/.*$/, '');
  const related = tools
    .filter((item) => item.id !== tool.id && item.subcategory === tool.subcategory && item.url.startsWith('http'))
    .slice(0, 6);
  return (
    <article className={`shell ${styles.article}`}>
      <a href="/library/" className={styles.back}>← Back to Library</a>
      <header>
        <div className={styles.eyebrow}>{tool.category} · {tool.subcategory}</div>
        <h1>{name}</h1>
        <p className={styles.articleSummary}>{description}</p>
      </header>
      <p>
        <a href={tool.url} target="_blank" rel="noopener noreferrer">Visit {domain} ↗</a>
      </p>
      <section>
        <h2>About this tool</h2>
        <p>Listed in the InsightGinie Library as “{tool.title}” under {tool.category} / {tool.subcategory}.</p>
        <p>
          Website: <a href={tool.url} target="_blank" rel="noopener noreferrer">{tool.url}</a>
        </p>
      </section>
      {related.length > 0 && (
        <section>
          <h2>Related {tool.subcategory} tools</h2>
          <ul>
            {related.map((item) => (
              <li key={item.id}>
                <Link href={`/library/tools/${toolSlug(item)}/`}>{toolName(item)}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className={styles.note}>Descriptions come from the tool’s own site where available; verify changing details before making decisions.</p>
    </article>
  );
}
