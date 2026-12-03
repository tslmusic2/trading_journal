import type { Request, Response } from "express"
import { isValidIdValue } from "../../utilities/isValidIdValue.ts"
import { pool } from "../../data/database.ts"
import { validateNewAccountPostPatch } from "../../middleware/validateNewAccountPostPatch.ts"

export async function updateAccount(req:Request, res:Response):Promise<void> {

    const user_id = req.session.userId

    if (user_id === undefined) {
        res.status(401).json({message: 'Please Login'})
        return
    }

    const validId = isValidIdValue(req.params.id)

    if (!validId.valid) {
        res.status(400).json({message: validId.message})
        return
    }
    
    const id = validId.id


    const reqBody:unknown = req.body

    const validatedReqBody = validateNewAccountPostPatch(reqBody)

    if (!validatedReqBody.valid) {
        res.status(400).json({message: validatedReqBody.message})
        return
    }

    const allowedColumns = [
        'broker_account_id',
        'account_type',
        'account_nickname',
        'account_description'
    ]

 
    const setKeys = []

    for (const field of Object.keys(validatedReqBody.data)) {
        if (!allowedColumns.includes(field)) {
            res.status(400).json({ message: 'Unexpected account update field' })
            return
        }

        setKeys.push(`${field} = $${setKeys.length + 1}`)
    }

    const values = Object.values(validatedReqBody.data)
    const whereValue = `$${values.length + 1}`
    const andValue = `$${values.length + 2}`



    try {
    
            const result = await pool.query(`
                UPDATE accounts 
                SET ${setKeys.join(', ')}
                WHERE id = ${whereValue}
                AND user_id = ${andValue};
            `, [...values, id, user_id])

    
            if (result.rowCount !== 1) {
                res.status(404).json({message: 'Account not found'})
                return
            }

            res.json({message: 'Account was updated successfully'})

    
        } catch(err) {
            console.error('Account Update error:', err)
            if (
                err instanceof Error &&
                'code' in err &&
                err.code === '23505' &&
                'constraint' in err &&
                err.constraint === 'accounts_user_id_broker_account_id_key'
            ) {
                res.status(409).json({ message: 'A trading account with this broker ID already exists' })
                return
            }

            res.status(500).json({message: 'Error updating trading account'})
            return
        } 
}