import type {Request, Response} from 'express'
import type { AccountInfoDbRow } from '../../types/types.ts'
import { pool } from '../../data/database.ts'

export async function getAccounts(req:Request, res:Response):Promise<void>  {


    if (req.session.userId === undefined) {
        res.status(401).json({message: 'Please Login'})
        return
    }

    const userId = req.session.userId

    try {
        const accountInfo = await pool.query<AccountInfoDbRow>(`
            SELECT 
                id, 
                broker_account_id,
                account_type,
                account_nickname,
                account_description
            FROM accounts
            WHERE user_id = $1
            AND is_archived = $2
        `, [userId, 'FALSE'])


        res.json({accountInfo: accountInfo.rows})
        return

    } catch(err) {
        console.error(err)
        res.status(500).json({message: 'Internal Server Error'})
        return
    }
}