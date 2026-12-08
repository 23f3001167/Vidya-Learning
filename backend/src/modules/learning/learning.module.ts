import { Module } from "@nestjs/common";
import { LearningService } from "./learning.service";
import { StudentLearningController } from "./student-learning.controller";

@Module({
  controllers: [StudentLearningController],
  providers: [LearningService],
  exports: [LearningService],
})
export class LearningModule {}
