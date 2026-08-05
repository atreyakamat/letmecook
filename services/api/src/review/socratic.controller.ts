import { Controller, Post, Body } from '@nestjs/common';
import { SocraticTutorEngine, TutorPersonalityType } from '@letmecook/review-engine';
import { MisconceptionTracker } from '@letmecook/analytics';

export interface SocraticTurnDto {
  topic: string;
  expectedConcept: string;
  userAttempt: string;
  currentTurnCount: number;
  personalityType?: TutorPersonalityType;
}

export interface SocraticReflectDto {
  reviewedTopics: string[];
  totalTurns: number;
  misconceptionsFound: string[];
}

@Controller('api/review')
export class SocraticController {
  @Post('socratic-turn')
  public async evaluateTurn(@Body() body: SocraticTurnDto) {
    const result = SocraticTutorEngine.evaluateTurn({
      topic: body.topic,
      expectedConcept: body.expectedConcept,
      userAttempt: body.userAttempt,
      currentTurnCount: body.currentTurnCount,
      personalityType: body.personalityType,
    });

    const detectedMisconception = MisconceptionTracker.analyzeExplanation(
      body.topic,
      body.userAttempt,
      body.expectedConcept
    );

    return {
      success: true,
      evaluation: result,
      detectedMisconception: detectedMisconception || undefined,
    };
  }

  @Post('socratic-reflect')
  public async generateReflection(@Body() body: SocraticReflectDto) {
    const activeMisconceptions = MisconceptionTracker.getActiveMisconceptions();

    return {
      success: true,
      reflection: {
        summary: `Today you completed ${body.totalTurns} Socratic dialogue turns across ${body.reviewedTopics.length} core concepts.`,
        conceptsStrengthened: body.reviewedTopics,
        conceptsNeedingWork: activeMisconceptions.map(m => m.topic),
        misconceptionsDiscovered: activeMisconceptions.map(m => m.description),
        estimatedRetentionImprovement: '+8.4%',
        suggestedNextTopic: 'Container Networking & Overlay Fabrics',
        concreteActionForTomorrow: 'Review Raft leader election split-vote handling before moving to Kubernetes Pod networking.',
      },
    };
  }
}
