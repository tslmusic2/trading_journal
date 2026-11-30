import type { Request, Response } from "express"

export function logoutUser(req:Request, res:Response): void {

    req.session.destroy((err) => {
        if (err) {
            console.error(err)
            res.status(500).json({message: 'Failed to Destroy Session'})
            return
        }

        res.clearCookie('trading_journal.sid')

        res.status(200).json({message: 'Logout was successfull'}) 
    })
    
    
}