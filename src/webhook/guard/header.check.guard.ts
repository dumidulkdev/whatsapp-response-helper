import {CanActivate, ExecutionContext, Injectable, UnauthorizedException} from "@nestjs/common";
import {Observable} from "rxjs";
import {ConfigService} from "@nestjs/config";


@Injectable()
export class CustomerHeaderGuard implements CanActivate {

    private readonly requiredHeaderValue: string
    private readonly requiredHeaderName:string

    constructor(private readonly configService:ConfigService) {
        this.requiredHeaderValue = this.configService.get<string>("REQUIRED_HEADER_VALUE") || ""
        this.requiredHeaderName = this.configService.get<string>("REQUIRED_HEADER_NAME") || ""

        console.log(this.requiredHeaderValue)
        console.log(this.requiredHeaderName )

    }


    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest();
        const header_value = request.headers[this.requiredHeaderName.toLowerCase()];

        if (!header_value){
            throw new UnauthorizedException("Missing required header")
        }

        if (header_value != this.requiredHeaderValue){
            throw new UnauthorizedException(
                `Required header not correct: ${request.headers[this.requiredHeaderName.toLowerCase()]}`
            )
        }
        return true
    }


}