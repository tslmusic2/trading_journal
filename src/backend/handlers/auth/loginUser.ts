import type { Request, Response } from "express"
import type { UserDbRow } from '../../types/types.ts'
import { validateEmailPassword } from '../../middleware/validateEmailPassword.ts'
import { pool } from '../../data/database.ts'
import argon2 from 'argon2'




export async function loginUser(req:Request, res:Response): Promise<void> {

    const validationData = validateEmailPassword(req.body)

    if (validationData.valid === false) {
        res.status(400).json(validationData.message)
        return
    }


    const { email, password } = validationData

    try {

        const normalizedEmail = email.trim().toLowerCase()

        const userInfo = await pool.query<UserDbRow>(`
            SELECT id, email, password_hash FROM users
            WHERE email = $1;
        `, [normalizedEmail])


        if (userInfo.rowCount !== 1) {
            res.status(401).json({message: 'Invalid Credentials'})
            return
        }

        const userRow = userInfo.rows[0]
        if (!userRow) {
            res.status(401).json({message: 'Invalid Credentials'})
            return
        }
        
        const verifiedPassword = await argon2.verify(userRow.password_hash, password)

        if (!verifiedPassword) {
            res.status(401).json({message: 'Invalid Credentials'})
            return
        }

        req.session.regenerate((err) => {

            if (err) {
                console.error(err)
                res.status(500).json({message: 'Failed to regenerate session'})
                return
            }
            req.session.userId = userRow.id

            req.session.save((err) => {
                if (err) {
                    console.error(err)
                    res.status(500).json({message: 'Failed to save session'})
                    return
                }

                res.json({message: 'You are now logged in'})
            })
        })


    } catch(err) {
        console.error(err)
        res.status(500).json({message: 'Unexpected Database Error'})
        return
    }
}