import type { Request, Response } from "express"
import { isValidJsonObject } from "../../utilities/isValidJsonObject.ts"
import { pool } from "../../data/database.ts"
import { isValidIdValue } from "../../utilities/isValidIdValue.ts"


export async function archiveAccount(req:Request, res:Response):Promise<void> {

    const user_id = req.session.userId

    if (user_id === undefined) {
        res.status(401).json({message: 'Please Login'})
        return
    }



    const reqBody: unknown = req.body

    if (!isValidJsonObject(reqBody)) {
        res.status(400).json({message: 'request must be a valid json object'})
        return
    }

    const allowedFields = ['is_archived']
    for (const field of Object.keys(reqBody)) {
        if (!allowedFields.includes(field)) {
            res.status(400).json({message: `${field} is not an allowed field`})
            return
        }
    }

    const { is_archived } = reqBody


    if (typeof is_archived !== 'boolean') {
        res.status(400).json({message: 'is_archived must be a boolean'})
        return
    }

    const validId = isValidIdValue(req.params.id)

    if (!validId.valid) {
        res.status(400).json({message: validId.message})
        return
    }
    
    const id = validId.id
    
    

    try {

        const result = await pool.query(`
            UPDATE accounts 
            SET is_archived = $1
            WHERE id = $2
            AND user_id = $3;
        `, [is_archived, id, user_id])

        if (result.rowCount !== 1) {
            res.status(404).json({message: 'Account not found'})
            return
        }

        const message = is_archived ? 'Account was archived successfully' : 'Account was restored successfully'
        res.json({message: message})

    } catch(err) {
        console.error(err)
        res.status(500).json({message: 'Internal Server Error'})
        return
    }
}