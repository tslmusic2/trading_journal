
import 'express-session'
declare module 'express-session' {
      interface SessionData {
       userId?: number
       }
}


//======== Validation Types ==========
export type ValidateEmailPWResult = 
{ valid: true, email:string, password: string } |
{ valid: false, message: string }

export type ValidateAccountPostPatchResult = 
{ valid: true, data: Partial<AccountInfo> } |
{ valid: false, message: string }

export type ValidateIdResult = 
{ valid: true, id: number } |
{ valid: false, message: string }


//======== Database Types ==========
export type UserDbRow = {
    id: number
    email: string
    password_hash: string
    created_at?: string
}


export type DasCsvRow = {
    row_number: number,
    Time: string,
    Symbol: string,
    Side: 'B' | 'S' | 'SS' | 'BC',
    Price: string,
    Qty: number,
    Route?: string | undefined,
    Broker: string | undefined,
    Account: string,
    Type: string | undefined
}

export type ExecutionsRow = {
    Time: string,
    Symbol: string,
    Side: string,
    Price: number,
    Qty: number,
    Route: string,
    Broker: string,
    Account: string,
    Type: 'margin' | 'short'
}



//======== Account Types ==========

export type AccountInfoDbRow = {
    id: number
    broker_account_id: string
    account_type: 'live' | 'sim'
    account_nickname: string
    account_description: string | null
}

export type AccountInfo = {
    broker_account_id: string
    account_type: 'live' | 'sim'
    account_nickname: string
    account_description: string | null
}