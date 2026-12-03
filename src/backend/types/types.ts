
import 'express-session'
declare module 'express-session' {
      interface SessionData {
       userId?: number
       }
}



export type ValidateEmailPWResult = 
{ valid: true, email:string, password: string } |
{ valid: false, message: string }

export type ValidateAccountPostPatchResult = 
{ valid: true, data: Partial<AccountInfo> } |
{ valid: false, message: string }

export type ValidateIdResult = 
{ valid: true, id: number } |
{ valid: false, message: string }



export type UserDbRow = {
    id: number
    email: string
    password_hash: string
    created_at?: string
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