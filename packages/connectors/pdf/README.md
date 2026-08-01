# @letmecook/connector-pdf

PDF Research Paper Connector for **letmecook** Memory Operating System.

## Features
- Extracts clean text content, section headings, title, and author metadata from PDF files.
- Computes SHA-256 content hashes to prevent duplicate ingestion.
- Normalizes extracted research paper content into canonical `SourceDocument` format.

## Usage
```ts
import { PDFConnector } from '@letmecook/connector-pdf';

const connector = new PDFConnector();
const doc = await connector.parsePdfFile('/path/to/paper.pdf');
```
