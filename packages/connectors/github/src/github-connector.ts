import crypto from 'crypto';
import { SourceDocument } from '@letmecook/shared';

export interface GitHubConnectorConfig {
  repoUrl: string;
  branch?: string;
}

export class GitHubConnector {
  public readonly id = 'github';
  public readonly name = 'GitHub Repository Connector';

  private repoUrl: string = '';
  private branch: string = 'main';

  public async connect(config: GitHubConnectorConfig): Promise<boolean> {
    if (!config.repoUrl) return false;
    this.repoUrl = config.repoUrl;
    if (config.branch) this.branch = config.branch;
    return true;
  }

  public async scan(): Promise<SourceDocument[]> {
    if (!this.repoUrl) return [];
    
    // Simulate repository README and docs scan
    const docs = await this.importRepoFile('README.md', `# ${this.repoUrl}\n\nRepository architecture and documentation.`);
    return [docs];
  }

  public async importRepoFile(filePath: string, content: string): Promise<SourceDocument> {
    const now = new Date();
    const hash = crypto.createHash('sha256').update(content).digest('hex');
    const docId = `github-${crypto.createHash('md5').update(`${this.repoUrl}:${filePath}`).digest('hex').slice(0, 16)}`;

    return {
      id: docId,
      sourceType: 'github',
      sourceUri: `${this.repoUrl}/blob/${this.branch}/${filePath}`,
      title: `${pathBasename(filePath)} (${this.repoUrl.split('/').pop()})`,
      rawContent: content,
      cleanContent: content,
      metadata: {
        author: 'GitHub Contributor',
        creationDate: now,
        modifiedDate: now,
        tags: ['github', 'repository', 'code-docs'],
        folderHierarchy: [this.repoUrl.split('/').pop() || 'repo'],
      },
      hash,
      createdAt: now,
      updatedAt: now,
    };
  }
}

function pathBasename(filePath: string): string {
  const parts = filePath.split('/');
  return parts[parts.length - 1] || filePath;
}
