import { Controller, Get, Post, Body } from '@nestjs/common';
import { VaultService } from './vault.service';

@Controller('api/vault')
export class VaultController {
  constructor(private readonly vaultService: VaultService) {}

  @Post('select')
  async selectVault(@Body() body: { vaultPath: string; ignorePatterns?: string[] }) {
    return await this.vaultService.setVaultConfig(body.vaultPath, body.ignorePatterns);
  }

  @Get('config')
  getVaultConfig() {
    return { success: true, config: this.vaultService.getVaultConfig() };
  }

  @Get('progress')
  getProgress() {
    return { success: true, progress: this.vaultService.getProgress() };
  }

  @Post('scan')
  async triggerScan() {
    return await this.vaultService.triggerVaultScan();
  }

  @Post('retry-failed')
  async retryFailed() {
    return await this.vaultService.retryFailed();
  }
}
