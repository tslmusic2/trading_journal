import type { Request, Response } from "express"
import { pool } from "../../data/database.ts"
import { isValidIdValue } from "../../utilities/isValidIdValue.ts"

export async function deleteAccount(req:Request, res:Response):Promise<void> {


    const userId = req.session.userId

    if (userId === undefined) {
        res.status(401).json({message: 'Please Login'})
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
            DELETE FROM accounts
            WHERE id = $1
            AND user_id = $2
            RETURNING id;
        `, [id, userId])

        if (result.rowCount !== 1) {
            res.status(404).json({message: 'Account not found'})
            return
        }

        res.status(200).json({message: 'Your broker account was deleted successfully', accountId: id})

    } catch (err) {
        console.error('Registration error:', err)
        if (
            err instanceof Error &&
            'code' in err &&
            err.code === '23503'
        ) {
            res.status(409).json({ message: 'This account has records associated with it and cannot be deleted.  Would you like to archive it instead?' })
            return
        }

        res.status(500).json({message: 'Error deleting trading account'})
        return
    }
}