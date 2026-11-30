
import 'express-session'
declare module 'express-session' {
      interface SessionData {
       userId?: number
       }
}



export type ValidateEmailPWResult = 
{valid: true, email:string, password: string} |
{ valid: false, message: string }


export type UserDbRow = {
    id: number
    email: string
    password_hash: string
    created_at?: string
}