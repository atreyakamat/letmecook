import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ConnectorsService } from './connectors.service';

export interface IngestPdfDto {
  filePath: string;
  textContent?: string;
}

export interface IngestGitHubDto {
  repoUrl: string;
  branch?: string;
}

@Controller('api/connectors')
export class ConnectorsController {
  constructor(private connectorsService: ConnectorsService) {}

  @Get()
  public getConnectors() {
    const connectors = this.connectorsService.getConnectors();
    return { success: true, connectors };
  }

  @Post(':id/enable')
  public toggleConnector(@Param('id') id: string, @Body() body: { enabled: boolean }) {
    this.connectorsService.toggleConnector(id, body.enabled);
    return { success: true, message: `Connector ${id} set to ${body.enabled ? 'enabled' : 'disabled'}.` };
  }

  @Post('pdf/ingest')
  public async ingestPdf(@Body() body: IngestPdfDto) {
    const doc = await this.connectorsService.ingestPdf(body.filePath, body.textContent);
    return { success: true, message: `Ingested PDF "${doc.title}".`, document: doc };
  }

  @Post('github/ingest')
  public async ingestGitHubRepo(@Body() body: IngestGitHubDto) {
    const docs = await this.connectorsService.ingestGitHubRepo(body.repoUrl, body.branch);
    return { success: true, message: `Ingested ${docs.length} files from GitHub repo "${body.repoUrl}".`, documents: docs };
  }
}
