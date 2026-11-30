import { validateEmailPassword } from '../../middleware/validateEmailPassword.ts'
import type { Request, Response } from "express"
import argon2 from 'argon2'
import { pool } from "../../data/database.ts"

export async function registerUser(req:Request, res:Response):Promise<void> {


    //take request to register parse it to json
    const validationData = validateEmailPassword(req.body)

    if (validationData.valid === false) {
        res.status(400).json({message: validationData.message})
        return
    }


    const {email, password} = validationData

    try {
    

        const normalizedEmail = email.trim().toLowerCase()

        //hash password
        const password_hash = await argon2.hash(password)

        //insert it into the database, with duplicate constraint check
        await pool.query(`
            INSERT INTO users (email, password_hash)
            VALUES ($1, $2)
        `, [normalizedEmail, password_hash])

        res.status(201).json({message: `${email} was registered successfully`})
        return

    } catch(err) {
        console.error('Registration error:', err)
        if (
            err instanceof Error &&
            'code' in err &&
            err.code === '23505' &&
            'constraint' in err &&
            err.constraint === 'users_email_key'
        ) {
            res.status(409).json({ message: 'Email is already registered' })
            return
        }

        console.error(err)
        res.status(500).json({message: 'Internal Server Error'})
        return
    }
}