import { Module } from '@nestjs/common';
import { MessageFormatterService } from './message-formatter.service';

@Module({
  providers: [MessageFormatterService],
  exports:[MessageFormatterService]
})
export class MessageFormatterModule {}
