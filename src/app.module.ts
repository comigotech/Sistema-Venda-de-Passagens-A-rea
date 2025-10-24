import { Module } from '@nestjs/common';
import { DatabaseModule } from './shared/database/database.module';
import { UsersModule } from './modules/users/users.module';
import { AppController } from './app.controller';

@Module({
  imports: [DatabaseModule, UsersModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
