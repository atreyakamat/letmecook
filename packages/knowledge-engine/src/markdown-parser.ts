import path from 'path';

export interface ParsedFrontmatter {
  title?: string;
  tags?: string[] | string;
  aliases?: string[] | string;
  [key: string]: any;
}

export interface MarkdownTask {
  text: string;
  completed: boolean;
  line: number;
}

export interface MarkdownHeading {
  text: string;
  level: number;
  line: number;
}

export interface MarkdownCodeBlock {
  language: string;
  code: string;
  line: number;
}

export interface MarkdownEmbed {
  target: string;
  isImage: boolean;
}

export interface ParsedMarkdownNote {
  title: string;
  frontmatter: ParsedFrontmatter;
  cleanContent: string;
  tags: string[];
  aliases: string[];
  wikilinks: { target: string; alias?: string }[];
  markdownLinks: { text: string; url: string }[];
  headings: MarkdownHeading[];
  tasks: MarkdownTask[];
  codeBlocks: MarkdownCodeBlock[];
  embeds: MarkdownEmbed[];
  outgoingLinks: string[];
  folderHierarchy: string[];
}

export class MarkdownParser {
  /**
   * Parse raw markdown string into a structured ParsedMarkdownNote object
   */
  public parse(rawContent: string, filePath: string, vaultPath: string): ParsedMarkdownNote {
    const filenameTitle = path.basename(filePath, path.extname(filePath));
    const relativePath = path.relative(vaultPath, filePath);
    const folderHierarchy = path.dirname(relativePath).split(path.sep).filter((f: string) => f && f !== '.');

    // 1. Extract YAML Frontmatter
    const { frontmatter, contentWithoutFrontmatter } = this.extractFrontmatter(rawContent);

    // 2. Determine Title (frontmatter title > H1 heading > filename)
    const h1Match = contentWithoutFrontmatter.match(/^#\s+(.+)$/m);
    const title = frontmatter.title || (h1Match ? h1Match[1].trim() : filenameTitle);

    // 3. Extract Tags (frontmatter tags + inline #tag matches)
    let frontmatterTags: string[] = [];
    if (Array.isArray(frontmatter.tags)) {
      frontmatterTags = frontmatter.tags.map((t: any) => String(t).replace(/^#/, ''));
    } else if (typeof frontmatter.tags === 'string') {
      frontmatterTags = (frontmatter.tags as string).split(/[\s,]+/).map((t: string) => t.replace(/^#/, ''));
    }

    const inlineTagRegex = /(?:^|\s)#([a-zA-Z0-9_\/-]+)/g;
    const inlineTags: string[] = [];
    let tagMatch: RegExpExecArray | null;
    while ((tagMatch = inlineTagRegex.exec(contentWithoutFrontmatter)) !== null) {
      if (tagMatch[1]) {
        inlineTags.push(tagMatch[1]);
      }
    }
    const tags = Array.from(new Set([...frontmatterTags, ...inlineTags]));

    // 4. Extract Aliases
    let aliases: string[] = [];
    if (Array.isArray(frontmatter.aliases)) {
      aliases = frontmatter.aliases.map((a: any) => String(a));
    } else if (typeof frontmatter.aliases === 'string') {
      aliases = (frontmatter.aliases as string).split(/[\s,]+/).map((a: string) => a.trim());
    }

    // 5. Extract Wikilinks [[Target|Alias]]
    const wikilinks: { target: string; alias?: string }[] = [];
    const wikiRegex = /\[\[(.*?)(?:\|(.*?))?\]\]/g;
    let wikiMatch: RegExpExecArray | null;
    while ((wikiMatch = wikiRegex.exec(contentWithoutFrontmatter)) !== null) {
      const matchIndex = wikiMatch.index;
      const isEmbed = matchIndex > 0 && contentWithoutFrontmatter[matchIndex - 1] === '!';

      if (wikiMatch[1] && !isEmbed) {
        wikilinks.push({
          target: wikiMatch[1].trim(),
          alias: wikiMatch[2] ? wikiMatch[2].trim() : undefined,
        });
      }
    }

    // 6. Extract Standard Markdown Links [text](url)
    const markdownLinks: { text: string; url: string }[] = [];
    const mdLinkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    let mdLinkMatch: RegExpExecArray | null;
    while ((mdLinkMatch = mdLinkRegex.exec(contentWithoutFrontmatter)) !== null) {
      const matchIndex = mdLinkMatch.index;
      const isEmbed = matchIndex > 0 && contentWithoutFrontmatter[matchIndex - 1] === '!';

      if (!isEmbed) {
        markdownLinks.push({
          text: mdLinkMatch[1].trim(),
          url: mdLinkMatch[2].trim(),
        });
      }
    }

    // 7. Extract Headings, Tasks, Code Blocks & Embeds line-by-line
    const lines = contentWithoutFrontmatter.split('\n');
    const headings: MarkdownHeading[] = [];
    const tasks: MarkdownTask[] = [];
    const codeBlocks: MarkdownCodeBlock[] = [];
    const embeds: MarkdownEmbed[] = [];

    let inCodeBlock = false;
    let currentCodeLang = '';
    let currentCodeLines: string[] = [];
    let codeStartLine = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const lineNum = i + 1;

      // Code Block Fence
      if (line.trim().startsWith('```')) {
        if (inCodeBlock) {
          codeBlocks.push({
            language: currentCodeLang,
            code: currentCodeLines.join('\n'),
            line: codeStartLine,
          });
          inCodeBlock = false;
          currentCodeLines = [];
          currentCodeLang = '';
        } else {
          inCodeBlock = true;
          currentCodeLang = line.trim().slice(3).trim();
          codeStartLine = lineNum;
        }
        continue;
      }

      if (inCodeBlock) {
        currentCodeLines.push(line);
        continue;
      }

      // Headings (# H1, ## H2, etc.)
      const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
      if (headingMatch) {
        headings.push({
          level: headingMatch[1].length,
          text: headingMatch[2].trim(),
          line: lineNum,
        });
      }

      // Tasks (- [ ] task text or - [x] task text)
      const taskMatch = line.match(/^\s*[-*+]\s+\[([ xX])\]\s+(.+)$/);
      if (taskMatch) {
        tasks.push({
          completed: taskMatch[1].toLowerCase() === 'x',
          text: taskMatch[2].trim(),
          line: lineNum,
        });
      }

      // Embeds ![[image.png]] or ![](image.png)
      const embedWikiMatch = line.match(/!\[\[(.*?)\]\]/);
      if (embedWikiMatch) {
        const target = embedWikiMatch[1];
        const isImage = /\.(png|jpe?g|gif|svg|webp)$/i.test(target);
        embeds.push({ target, isImage });
      }

      const embedMdMatch = line.match(/!\[(.*?)\]\((.*?)\)/);
      if (embedMdMatch) {
        const target = embedMdMatch[2];
        const isImage = /\.(png|jpe?g|gif|svg|webp)$/i.test(target) || target.startsWith('data:image');
        embeds.push({ target, isImage });
      }
    }

    // Consolidated list of outgoing link targets
    const outgoingLinks = Array.from(new Set([
      ...wikilinks.map((w: any) => w.target),
      ...markdownLinks.map((m: any) => m.url).filter((u: string) => !u.startsWith('http://') && !u.startsWith('https://')),
    ]));

    return {
      title,
      frontmatter,
      cleanContent: contentWithoutFrontmatter,
      tags,
      aliases,
      wikilinks,
      markdownLinks,
      headings,
      tasks,
      codeBlocks,
      embeds,
      outgoingLinks,
      folderHierarchy,
    };
  }

  private extractFrontmatter(raw: string): { frontmatter: ParsedFrontmatter; contentWithoutFrontmatter: string } {
    const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;
    const match = raw.match(frontmatterRegex);

    if (!match) {
      return { frontmatter: {}, contentWithoutFrontmatter: raw };
    }

    const yamlBlock = match[1];
    const contentWithoutFrontmatter = raw.slice(match[0].length);
    const frontmatter: ParsedFrontmatter = {};

    // Simple YAML Key-Value Parser
    const lines = yamlBlock.split('\n');
    let currentKey = '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;

      const kvMatch = trimmed.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
      if (kvMatch) {
        currentKey = kvMatch[1];
        let val: any = kvMatch[2].trim();

        // Handle inline array syntax [tag1, tag2]
        if (val.startsWith('[') && val.endsWith(']')) {
          val = val.slice(1, -1).split(',').map((s: string) => s.trim().replace(/^['"]|['"]$/g, ''));
        } else if (val.startsWith('"') && val.endsWith('"')) {
          val = val.slice(1, -1);
        } else if (val.startsWith("'") && val.endsWith("'")) {
          val = val.slice(1, -1);
        }

        frontmatter[currentKey] = val;
      } else if (trimmed.startsWith('-') && currentKey) {
        // Handle YAML bullet list item
        const itemVal = trimmed.slice(1).trim().replace(/^['"]|['"]$/g, '');
        if (!Array.isArray(frontmatter[currentKey])) {
          frontmatter[currentKey] = [];
        }
        (frontmatter[currentKey] as string[]).push(itemVal);
      }
    }

    return { frontmatter, contentWithoutFrontmatter };
  }
}
