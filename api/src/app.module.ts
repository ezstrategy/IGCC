import { Controller, Get, Module } from "@nestjs/common";
import { APP_FILTER, APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { CONFIG, loadConfig } from "./config";
import { PrismaService } from "./prisma.service";
import { AuditService } from "./common/audit.service";
import { MailService } from "./common/mail.service";
import { TurnstileService } from "./common/turnstile.service";
import { ErrorFilter } from "./common/errors";
import { AuthService } from "./auth/auth.service";
import { AuthController } from "./auth/auth.controller";
import { AdminGuard } from "./auth/guards";
import { AdminEnquiriesController, EnquiriesController, EnquiriesService } from "./enquiries/enquiries";
import { AdminCoursesController, CoursesController } from "./courses/courses";
import { VerifyController, VerifyService } from "./verify/verify";
import { AdminUsersController } from "./admin/users";

@Controller("health")
class HealthController {
  @Get()
  health() {
    return { ok: true };
  }
}

@Module({
  imports: [ThrottlerModule.forRoot({ throttlers: [{ ttl: 60_000, limit: 120 }], skipIf: () => process.env.NODE_ENV === "test" && process.env.THROTTLE_IN_TESTS !== "1" })],
  controllers: [HealthController, AuthController, EnquiriesController, AdminEnquiriesController, CoursesController, AdminCoursesController, VerifyController, AdminUsersController],
  providers: [
    { provide: CONFIG, useFactory: () => loadConfig() },
    PrismaService,
    AuditService,
    MailService,
    TurnstileService,
    AuthService,
    AdminGuard,
    EnquiriesService,
    VerifyService,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_FILTER, useClass: ErrorFilter },
  ],
})
export class AppModule {}
