import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { DatabaseService } from './database.service';
import { HealthController } from './health.controller';
import { AccessControlController, JwtLabGuard } from './labs/access-control.controller';
@Module({
  controllers: [AuthController, HealthController, AccessControlController],
  providers: [DatabaseService, AuthService, JwtLabGuard],
})
export class AppModule {}
