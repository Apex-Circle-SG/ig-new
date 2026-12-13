import type { ReactNode } from 'react';
import { Children, isValidElement } from 'react';
import { safeJsonLd } from '@insightginie/seo';
import styles from './guide-article.module.css';

/**
 * Shared template for every InsightGinie guide page.
 *
 * New guides must use this component instead of hand-writing their own
 * <main> markup: it guarantees the site shell, eyebrow, title size,
 * answer callout, section spacing and link styling stay identical, and it
 * avoids a second <main> nested inside the root layout's <main>.
 *
 * It also emits JSON-LD for every guide: an Article schema (headline,
 * description, canonical URL, author/publisher) and, when the page has a
 * "Frequently asked questions" section, a FAQPage schema built from the
 * h3 questions and the paragraphs that follow them — so the FAQ stays a
 * single source of truth in the page markup.
 */

function textOf(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return '';
}

type Faq = { question: string; answer: string };

function extractFaqs(children: ReactNode): Faq[] {
  const faqs: Faq[] = [];
  let inFaq = false;
  let current: Faq | null = null;
  const flush = () => {
    if (current && current.question && current.answer.trim()) faqs.push(current);
    current = null;
  };
  const walk = (nodes: ReactNode) => {
    for (const child of Children.toArray(nodes)) {
      if (!isValidElement<{ children?: ReactNode }>(child)) continue;
      const type = child.type;
      if (typeof type === 'symbol') {
        // React fragment: recurse into its children.
        walk(child.props.children);
        continue;
      }
      if (type === 'h2') {
        const heading = textOf(child.props.children).trim();
        if (heading === 'Frequently asked questions') {
          inFaq = true;
          continue;
        }
        if (inFaq) return; // the next section ends the FAQ
        continue;
      }
      if (!inFaq) continue;
      if (type === 'h3') {
        flush();
        current = { question: textOf(child.props.children).trim(), answer: '' };
      } else if (type === 'p' && current) {
        const text = textOf(child.props.children).trim();
        if (text) current.answer = current.answer ? `${current.answer} ${text}` : text;
      }
    }
  };
  walk(children);
  flush();
  return faqs;
}

export default function GuideArticle({
  title,
  intro,
  answer,
  description,
  canonical,
  children,
}: {
  title: string;
  intro?: string;
  answer?: ReactNode;
  description?: string;
  canonical?: string;
  children: ReactNode;
}) {
  const faqs = extractFaqs(children);
  const articleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    author: { '@type': 'Organization', name: 'InsightGinie', url: 'https://insightginie.com' },
    publisher: { '@type': 'Organization', name: 'InsightGinie', url: 'https://insightginie.com' },
    inLanguage: 'en-US',
  };
  if (description) articleSchema.description = description;
  if (canonical) {
    articleSchema.mainEntityOfPage = {
      '@type': 'WebPage',
      '@id': `https://insightginie.com${canonical}`,
    };
  }
  const faqSchema =
    faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }
      : null;
  return (
    <div className="shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }} />
      {faqSchema ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }} />
      ) : null}
      <article className={styles.article}>
        <div className={styles.eyebrow}>US income, explained in bands</div>
        <h1>{title}</h1>
        {intro ? <p className={styles.intro}>{intro}</p> : null}
        {answer ? <div className={styles.answer}>{answer}</div> : null}
        {children}
      </article>
    </div>
  );
}
