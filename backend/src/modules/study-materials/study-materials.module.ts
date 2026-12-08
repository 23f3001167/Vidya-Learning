import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PdfViewGuard } from "./pdf-view.guard";
import { StudentStudyMaterialsController } from "./student-study-materials.controller";
import { StudyMaterialsService } from "./study-materials.service";

@Module({
  imports: [ConfigModule],
  controllers: [StudentStudyMaterialsController],
  providers: [StudyMaterialsService, PdfViewGuard],
  exports: [StudyMaterialsService],
})
export class StudyMaterialsModule {}
