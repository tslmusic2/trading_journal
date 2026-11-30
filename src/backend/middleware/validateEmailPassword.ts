import { isValidJsonObject } from "../utilities/isValidJsonObject.ts"
import type { ValidateEmailPWResult } from "../types/types.ts"
import validator from 'validator'

export function validateEmailPassword(data:unknown): ValidateEmailPWResult {


    if (!isValidJsonObject(data)) {
        return {valid: false, message: 'request must be a valid JSON object'}
    }


    const requiredFields = ['email', 'password']

    for (const field of requiredFields) {
        if (!Object.keys(data).includes(field)) {
            return {valid: false, message: `${field} is a required field`}
        }
    }

    for (const field of Object.keys(data)) {
        if (!requiredFields.includes(field)) {
            return {valid: false, message: `${field} is not an allowed field`}
        }
    }



    const {email, password} = data

    if (
        typeof email !== 'string' ||
        email.trim().length === 0 ||
        !validator.isEmail(email)
    ) {
        return {valid: false, message: 'email must be a valid email address'}
    }

    if (
        typeof password !== 'string' ||
        password.length < 8 ||
        password.length > 100
    ) {
        return {valid: false, message: 'Password must be between 8-100 characters'}
    }

    return {valid: true, email: email, password: password}
}