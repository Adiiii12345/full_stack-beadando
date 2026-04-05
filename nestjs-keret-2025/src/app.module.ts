import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TermekekModule } from './termekek/termekek.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }), TermekekModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
