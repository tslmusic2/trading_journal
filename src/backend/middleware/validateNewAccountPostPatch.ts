import type { ValidateAccountPostPatchResult, AccountInfo } from "../types/types.ts";
import { isValidJsonObject } from "../utilities/isValidJsonObject.ts";


export function validateNewAccountPostPatch(data:unknown):ValidateAccountPostPatchResult {

    if (!isValidJsonObject(data)) {
        return {valid: false, message: 'Request must be a valid json object'}
    }

    const {
        broker_account_id, 
        account_type, 
        account_nickname, 
        account_description
    } = data



    if (broker_account_id !== undefined) {
        if (
            typeof broker_account_id !== 'string' ||
            broker_account_id.trim().length === 0 ||
            broker_account_id.length > 100
        ) {
            return {valid: false, message: `broker_account_id must be a non empty string`}
        }
    }  


    if (
        account_type !== undefined &&
        (account_type !== 'live' && 
        account_type !== 'sim')
    ) {
        return {valid: false, message: 'account_type must be live or sim'}
    }


    if (
        account_nickname !== undefined &&
        (typeof account_nickname !== 'string' ||
        account_nickname.trim().length === 0 ||
        account_nickname.length > 100)
     ) {
        return {valid: false, message: 'account_nickname must be a non empty string'}
    }


    if (
        account_description !== undefined &&
        account_description !== null &&
        (
            typeof account_description !== 'string' || 
            account_description.trim().length === 0 ||
            account_description.length > 1000
        )
    ) {
        return {valid: false, message: 'account_description must be a non empty string or null'}
    }


    const allowedFields = [
        'broker_account_id', 
        'account_type', 
        'account_nickname',
        'account_description'
    ]

    for (const field of Object.keys(data)) {
        if (!allowedFields.includes(field)) {
            return {valid: false, message: `${field} is not an allowed field`}
        }
         
        
    }

    if (Object.keys(data).length === 0) {
        return {valid: false, message: 'Request must contain at least 1 field'}
    }


    const validatedData: Partial<AccountInfo> = {}

    if (typeof broker_account_id === 'string') {
        validatedData.broker_account_id = broker_account_id.trim()
    }

    if (account_type === 'live' || account_type === 'sim') {
        validatedData.account_type = account_type
    }

    if (typeof account_nickname === 'string') {
        validatedData.account_nickname = account_nickname.trim()
    }

    if (typeof account_description === 'string') {
        validatedData.account_description = account_description.trim()
    } 
    if (account_description === null) {
        validatedData.account_description = account_description
    } 


        return {
            valid: true, 
            data: validatedData
    }
}