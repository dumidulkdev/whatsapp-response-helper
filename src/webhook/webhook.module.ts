import { Module } from '@nestjs/common';
import { WebhookService } from './webhook.service';
import { WebhookController } from './webhook.controller';
import {HttpModule} from "@nestjs/axios";
import { MessageFormatterModule } from './util/message-formatter/message-formatter.module';

@Module({
  imports:[
      HttpModule.register({
        timeout:5000
      }),
      MessageFormatterModule
  ],
  providers: [WebhookService],
  controllers: [WebhookController]
})
export class WebhookModule {}
