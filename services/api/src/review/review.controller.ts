import { Controller, Get, Post, Body } from '@nestjs/common';
import { ReviewService } from './review.service.js';
import { Rating } from '@letmecook/shared';

@Controller('api/review')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Get('queue')
  getQueue() {
    const queue = this.reviewService.getDueQueue();
    return { count: queue.length, queue };
  }

  @Post('evaluate')
  async evaluateAttempt(@Body() body: { questionId: string; userAttempt: string; expectedAnswer: string; rubric?: string[] }) {
    const evaluation = await this.reviewService.evaluateAttempt(body.questionId, body.userAttempt, body.expectedAnswer, body.rubric);
    return { success: true, evaluation };
  }

  @Post('rate')
  submitRating(@Body() body: { noteId: string; rating: Rating }) {
    return this.reviewService.submitRating(body.noteId, body.rating);
  }
}
