import { Module } from "@nestjs/common";
import { AdminAuthController } from "./admin-auth.controller";
import { AdminAuthService } from "./admin-auth.service";
import { AdminRoleGuard } from "./admin-role.guard";

@Module({
  controllers: [AdminAuthController],
  providers: [AdminAuthService, AdminRoleGuard],
  exports: [AdminAuthService],
})
export class AdminModule {}
