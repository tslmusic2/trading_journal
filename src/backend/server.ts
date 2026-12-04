import express from 'express'
import cors from 'cors'
import { authRouter } from './routers/authRouters.ts'
import { tradesRouter } from './routers/tradesRouters.ts'
import { tradingAccountsRouter } from './routers/tradingAccountsRouters.ts'
import { calendarRouter } from './routers/calendarRouters.ts'
import { importsRouter } from './routers/importsRouters.ts'
import session from 'express-session'
import connectPgSimple from 'connect-pg-simple'
import { uploadErrorHandler } from './middleware/csvUpload.ts'

import { pool } from './data/database.ts'

const PORT = 8000


export const app = express()

app.use(cors())
app.use(express.json())

//------------------Sessions----------
const sessionSecret = process.env.SESSION_SECRET	

if (!sessionSecret) {	
    throw new Error('SESSION_SECRET is not configured')	
}	

const PgSessionStore = connectPgSimple(session)

const sessionStore = new PgSessionStore({
    pool: pool
})

app.use(session({
    store: sessionStore,	
    secret: sessionSecret,	
    resave: false,	
    rolling: true,
    name: 'trading_journal.sid',
    saveUninitialized: false,	
    cookie: {	
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 2
    }	
}))	
//--------------------------------------


app.use('/api/auth', authRouter)
app.use('/api/trading-accounts', tradingAccountsRouter)
app.use('/api/imports', importsRouter)


app.use('/api/trades', tradesRouter)
app.use('/api/calendar', calendarRouter)


app.use(uploadErrorHandler)

app.use((req, res) => {
    res.status(404).json({message: 'Endpoint not found'})
})


app.listen(PORT, () => console.log(`Server listening on port: ${PORT}`))