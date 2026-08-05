import { Controller, Get } from '@nestjs/common';
import { CoachService } from './coach.service';

@Controller('api/coach')
export class CoachController {
  constructor(private coachService: CoachService) {}

  @Get('briefing')
  public async getBriefing() {
    const briefing = await this.coachService.getDailyBriefing();
    return { success: true, briefing };
  }
}
