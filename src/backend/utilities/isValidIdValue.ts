import type { ValidateIdResult } from "../types/types.ts"

export function isValidIdValue(id: unknown):ValidateIdResult {

    if (typeof id !== 'string') {
        return { valid: false, message: 'id must be a string' }
    }

    if (!/^[1-9][0-9]*$/.test(id)) {
        return { valid: false, message: 'id contains unallowed characters' }
    }

    const idNumber = Number(id)
    if (
        !Number.isSafeInteger(idNumber) || 
        idNumber < 1 
    ) {
        return { valid: false, message: 'id must be a positive integer' }
    }

    return { valid: true, id: idNumber }
}