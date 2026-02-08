
class key{
    id?:string
    fromMe?:boolean
    remoteJid?:string
    senderPn?:string
    cleanedSenderPn?:string
    senderLid?:string
    addressingMode?:string
}

class messages{
    key:key
    messageTimestamp?:bigint
    pushName?:string
    broadcast?:boolean
    message?:message
    messageBody?:string
    remoteJid?:string
    id?:string
}

class data{
    messages?:messages
}

class deviceListMetadata{
    senderKeyHash?:string
    senderTimestamp?:string
    recipientKeyHash?:string
    recipientTimestamp?:string
}

class messageContextInfo{
    deviceListMetadata?:deviceListMetadata
}

class message{
    conversation?:string
    messageContextInfo?:messageContextInfo
    deviceListMetadataVersion?:number
    messageSecret?:string
}


export class WebhookRequestDto{
    event?:string
    sessionId:string
    data?:data
    timestamp?:bigint
}