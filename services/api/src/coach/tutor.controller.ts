import { Controller, Post, Body } from '@nestjs/common';
import { TutorService, ChatMessage } from './tutor.service';

export interface ChatDto {
  message: string;
  history?: ChatMessage[];
}

@Controller('api/coach')
export class TutorController {
  constructor(private tutorService: TutorService) {}

  @Post('chat')
  public async chat(@Body() body: ChatDto) {
    const result = await this.tutorService.chatWithKnowledge(body.message, body.history);
    return { success: true, ...result };
  }
}
