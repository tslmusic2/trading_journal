import express from 'express'


export const tradingAccountsRouter = express.Router()


//tradingAccountsRouter.get('/') //get accounts
//tradingAccountsRouter.post('/') //add new account
//tradingAccountsRouter.patch('/') //update existing account
//tradingAccountsRouter.delete('/') //delete existing account


//tradingAccountsRouter.put('/') //????????change an account?????  keep same data but new account number?
//if someone changed brokers for example.  doesnt want to lose al their data
     //they just want to change the account number OR still have acces to the old account
          //data so they use ALL the data from both accounts for stat analysis