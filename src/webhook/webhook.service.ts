import {BadRequestException, Injectable} from '@nestjs/common';
import {WebhookRequestDto} from "./dto/webhook.request.dto";
import {ConfigService} from "@nestjs/config";
import { HttpService } from '@nestjs/axios';
import {MessageFormatterService} from "./util/message-formatter/message-formatter.service";

@Injectable()
export class WebhookService {

    constructor(private readonly configService:ConfigService,private readonly httpService:HttpService,private readonly  messageFormatter:MessageFormatterService) {}

    async webhook_handler(event:WebhookRequestDto){
        //check event name
        if (event.event != this.configService.get<string>("MESSAGE_RECIVE_EVENT")){
            throw new BadRequestException("event name mismatch")
        }

        if ( event.data?.messages?.message?.conversation != this.configService.get<string>("TRIGGER_MESSAGE")){
            return null
        }

        await this.send_whastapp_message(event.data?.messages?.key?.cleanedSenderPn,event.data?.messages?.pushName)

    }

    //  send message via wasender function
    async send_whastapp_message(number?:string,name?:string){
        try {
            if (number){
                const url = "https://www.wasenderapi.com/api/send-message"
                const text = await this.messageFormatter.message_formatter(name)
                const data = {
                    "to":`+${number}`,
                    "text":text
                }
                const response = await  this.httpService.axiosRef.post(url,data,{
                    headers:{
                        'Authorization':`Bearer ${this.configService.get<string>("WASENDER_API_KEY")}`,
                        'Content-Type': 'application/json',
                    }
                })
            }
        }catch (e){
            return null
        }
    }
}
