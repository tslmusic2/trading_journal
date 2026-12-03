import express from 'express'
import { getAccounts } from '../handlers/tradingAccounts/getAccounts.ts'
import { requireAuth } from '../middleware/requireAuth.ts'
import { addNewAccount } from '../handlers/tradingAccounts/addNewAccount.ts'
import { deleteAccount } from '../handlers/tradingAccounts/deleteAccount.ts'
import { updateAccount } from '../handlers/tradingAccounts/updateAccount.ts'
import { archiveAccount } from '../handlers/tradingAccounts/archiveAccount.ts'

export const tradingAccountsRouter = express.Router()

tradingAccountsRouter.use(requireAuth)

tradingAccountsRouter.get('/', getAccounts) //get accounts
tradingAccountsRouter.post('/', addNewAccount) //add new account
tradingAccountsRouter.patch('/:id', updateAccount) //update existing account
tradingAccountsRouter.patch('/:id/archive', archiveAccount) //Archive existing account with data associated to it
tradingAccountsRouter.delete('/:id', deleteAccount) //delete existing account with no data associated to it

