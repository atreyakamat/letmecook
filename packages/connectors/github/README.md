# @letmecook/connector-github

GitHub Repository Connector for **letmecook** Memory Operating System.

## Features
- Imports repository README files, architectural documentation, and code snippets.
- Preserves folder hierarchy tags and repository branch provenance.
- Converts GitHub code assets into standardized `SourceDocument` instances.

## Usage
```ts
import { GitHubConnector } from '@letmecook/connector-github';

const connector = new GitHubConnector();
await connector.connect({ repoUrl: 'https://github.com/user/repo' });
const docs = await connector.scan();
```
