import {Body, Controller, HttpCode, HttpStatus, Post, UseGuards} from '@nestjs/common';
import {WebhookService} from "./webhook.service";
import {CustomerHeaderGuard} from "./guard/header.check.guard";
import {ConfigService} from "@nestjs/config";
import {WebhookRequestDto} from "./dto/webhook.request.dto";

@Controller('webhook')
export class WebhookController {

    constructor(private readonly webhookService:WebhookService) {}

    @Post()
    @UseGuards(CustomerHeaderGuard)
    @HttpCode(HttpStatus.OK)
    async webhook_controller(@Body() event:WebhookRequestDto){
        return await this.webhookService.webhook_handler(event)
    }
}
