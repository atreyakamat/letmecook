# ADR 0005: Universal Multi-Source Connector Architecture

## Status
Accepted

## Date
2026-07-29

## Context
Initial iterations of letmecook focused primarily on local Obsidian vaults. To enable true universal memory management across diverse learning mediums, the platform requires standard connectors for PDFs, GitHub repositories, video transcripts, and web highlights.

## Decision
We establish the `SourceConnector` interface contract in `@letmecook/shared`. All external connectors must normalize source data into a standardized `SourceDocument` schema containing raw content, clean markdown, author metadata, and SHA-256 hashes.

## Consequences
- The learning engine, vector embeddings, and FSRS scheduler remain completely decoupled from source file formats.
- Connectors can be added or updated independently without altering the core AI pipeline.
