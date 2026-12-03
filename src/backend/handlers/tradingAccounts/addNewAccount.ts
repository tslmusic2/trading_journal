import type {Request, Response} from 'express'
import { validateNewAccountPostPatch } from '../../middleware/validateNewAccountPostPatch.ts'
import { pool } from '../../data/database.ts'

export async function addNewAccount(req:Request, res:Response):Promise<void> {

    const validatedReqBody = validateNewAccountPostPatch(req.body)

    if (validatedReqBody.valid === false) {
        res.status(400).json({message: validatedReqBody.message})
        return
    }

    const userId = req.session.userId

    const {
        broker_account_id, 
        account_type, 
        account_nickname, 
        account_description
    } = validatedReqBody.data

    if (
        userId === undefined ||
        broker_account_id === undefined ||
        account_type === undefined ||
        account_nickname === undefined
    ) {
        res.status(400).json({message: 'Request is missing a required field'})
        return
    }



    try {

        const result = await pool.query(`
            INSERT INTO accounts (
                user_id, 
                broker_account_id, 
                account_type, 
                account_nickname, 
                account_description
            ) VALUES (
                $1, $2, $3, $4, $5
            );
        `, [userId, broker_account_id, account_type, account_nickname, account_description ?? null])

        if (result.rowCount !== 1) {
            res.status(400).json({message: 'Error adding account to database'})
            return
        }

        res.status(201).json({message: 'Account added successfully'})

    } catch(err) {
        console.error('Registration error:', err)
        if (
            err instanceof Error &&
            'code' in err &&
            err.code === '23505' &&
            'constraint' in err &&
            err.constraint === 'accounts_user_id_broker_account_id_key'
        ) {
            res.status(409).json({ message: 'account is already registered' })
            return
        }

        console.error(err)
        res.status(500).json({message: 'Internal Server Error'})
        return
    }
}