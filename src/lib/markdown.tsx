import { Fragment, type ReactNode } from "react";
import { site } from "@/data/site";

/**
 * A small, safe Markdown renderer for assistant replies and blog articles.
 *
 * Supports paragraphs, ## and ### headings, bulleted and numbered lists, block
 * quotes, simple pipe tables, **bold**, *italic*, `code`, [links](url), and bare
 * URLs and email addresses. It never renders raw HTML: every piece of text goes
 * through React, and links are limited to http(s), mailto:, tel: and site paths.
 */
type Variant = "chat" | "article";

export function Markdown({ text, variant = "chat" }: { text: string; variant?: Variant }) {
  return <>{parseBlocks(text, variant)}</>;
}

/** Returns a safe href, or null when the URL must render as plain text. */
export function safeHref(raw: string): string | null {
  const url = raw.trim();
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  if (/^https?:\/\/[^\s]+$/i.test(url)) return url;
  if (/^mailto:[^\s@]+@[^\s@]+$/i.test(url)) return url;
  if (/^tel:\+?[\d\s()-]+$/i.test(url)) return url.replace(/\s/g, "");
  return null;
}

function isInternal(href: string) {
  return href.startsWith("/") || href.startsWith(site.origin + "/") || href === site.origin;
}

function MarkdownLink({ href, children }: { href: string; children: ReactNode }) {
  if (isInternal(href) || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return <a href={href}>{children}</a>;
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

const inlinePattern = new RegExp(
  [
    String.raw`\*\*(?<bold>[^*]+?)\*\*`,
    "`(?<code>[^`]+)`",
    String.raw`\[(?<label>[^\]]+)\]\((?<url>[^)\s]+)\)`,
    String.raw`(?<bare>https?:\/\/[^\s<>()]*[^\s<>().,;:!?'"*])`,
    String.raw`(?<email>[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})`,
    String.raw`(?<![\w*])\*(?<italic>[^*\s][^*]*?)\*(?![\w*])`,
  ].join("|"),
  "g",
);

export function parseInline(text: string, allowLinks = true): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(inlinePattern)) {
    const groups = match.groups ?? {};
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const key = `${start}-${nodes.length}`;
    if (groups["bold"] !== undefined) {
      nodes.push(<strong key={key}>{parseInline(groups["bold"], allowLinks)}</strong>);
    } else if (groups["code"] !== undefined) {
      nodes.push(<code key={key}>{groups["code"]}</code>);
    } else if (groups["label"] !== undefined && groups["url"] !== undefined) {
      const href = allowLinks ? safeHref(groups["url"]) : null;
      const label = parseInline(groups["label"], false);
      nodes.push(
        href ? (
          <MarkdownLink key={key} href={href}>
            {label}
          </MarkdownLink>
        ) : (
          <Fragment key={key}>{label}</Fragment>
        ),
      );
    } else if (groups["bare"] !== undefined) {
      const href = allowLinks ? safeHref(groups["bare"]) : null;
      nodes.push(
        href ? (
          <MarkdownLink key={key} href={href}>
            {groups["bare"].replace(/^https?:\/\//, "")}
          </MarkdownLink>
        ) : (
          groups["bare"]
        ),
      );
    } else if (groups["email"] !== undefined) {
      nodes.push(
        allowLinks ? (
          <a key={key} href={`mailto:${groups["email"]}`}>
            {groups["email"]}
          </a>
        ) : (
          groups["email"]
        ),
      );
    } else if (groups["italic"] !== undefined) {
      nodes.push(<em key={key}>{parseInline(groups["italic"], allowLinks)}</em>);
    }
    last = start + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

const bullet = /^\s*[-*•]\s+/;
const numbered = /^\s*\d+[.)]\s+/;
const heading = /^(#{1,6})\s+/;
const tableRow = /^\s*\|.*\|\s*$/;
const tableRule = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;

function cells(row: string) {
  return row
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());
}

function parseBlocks(text: string, variant: Variant): ReactNode[] {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;
  const lineBreaks = variant === "chat";

  while (index < lines.length) {
    const line = lines[index] ?? "";
    const key = `b${index}`;
    if (!line.trim()) {
      index += 1;
      continue;
    }

    const headingMatch = heading.exec(line);
    if (headingMatch) {
      const content = parseInline(line.slice(headingMatch[0].length).trim());
      const level = headingMatch[1]?.length ?? 2;
      if (variant === "chat") {
        blocks.push(
          <p key={key} className="md-heading">
            <strong>{content}</strong>
          </p>,
        );
      } else if (level >= 3) {
        blocks.push(<h3 key={key}>{content}</h3>);
      } else {
        blocks.push(<h2 key={key}>{content}</h2>);
      }
      index += 1;
      continue;
    }

    if (bullet.test(line) || numbered.test(line)) {
      const ordered = numbered.test(line);
      const pattern = ordered ? numbered : bullet;
      const items: ReactNode[] = [];
      while (index < lines.length && pattern.test(lines[index] ?? "")) {
        let item = (lines[index] ?? "").replace(pattern, "");
        index += 1;
        // Indented continuation lines belong to the same item.
        while (
          index < lines.length &&
          /^\s{2,}\S/.test(lines[index] ?? "") &&
          !bullet.test(lines[index] ?? "") &&
          !numbered.test(lines[index] ?? "")
        ) {
          item += " " + (lines[index] ?? "").trim();
          index += 1;
        }
        items.push(<li key={items.length}>{parseInline(item.trim())}</li>);
      }
      blocks.push(ordered ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>);
      continue;
    }

    if (tableRow.test(line) && tableRule.test(lines[index + 1] ?? "")) {
      const head = cells(line);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && tableRow.test(lines[index] ?? "")) {
        rows.push(cells(lines[index] ?? ""));
        index += 1;
      }
      blocks.push(
        <div key={key} className="md-table" role="region" aria-label="Table" tabIndex={0}>
          <table>
            <thead>
              <tr>
                {head.map((cell, column) => (
                  <th key={column} scope="col">
                    {parseInline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, column) =>
                    column === 0 ? (
                      <th key={column} scope="row">
                        {parseInline(cell)}
                      </th>
                    ) : (
                      <td key={column}>{parseInline(cell)}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (/^\s*>\s?/.test(line)) {
      const quote: string[] = [];
      while (index < lines.length && /^\s*>\s?/.test(lines[index] ?? "")) {
        quote.push((lines[index] ?? "").replace(/^\s*>\s?/, ""));
        index += 1;
      }
      blocks.push(<blockquote key={key}>{parseInline(quote.join(" "))}</blockquote>);
      continue;
    }

    const paragraph: string[] = [];
    while (index < lines.length) {
      const next = lines[index] ?? "";
      if (
        !next.trim() ||
        heading.test(next) ||
        bullet.test(next) ||
        numbered.test(next) ||
        /^\s*>\s?/.test(next) ||
        (tableRow.test(next) && tableRule.test(lines[index + 1] ?? ""))
      ) {
        break;
      }
      paragraph.push(next.trim());
      index += 1;
    }
    blocks.push(
      <p key={key}>
        {lineBreaks
          ? paragraph.map((part, partIndex) => (
              <Fragment key={partIndex}>
                {partIndex > 0 ? <br /> : null}
                {parseInline(part)}
              </Fragment>
            ))
          : parseInline(paragraph.join(" "))}
      </p>,
    );
  }
  return blocks;
}
