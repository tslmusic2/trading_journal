import express from 'express'
import { requireAuth } from '../middleware/requireAuth.ts'


export const tradesRouter = express.Router()

tradesRouter.use(requireAuth)

//tradesRouter.get('/', getTrades) //get all trades     //add filters and sorting here??
//tradesRouter.get('/:id', getSingleTrade) //get 1 trade
//tradesRouter.post('/', addNewTrade) //post a trade
//tradesRouter.delete('/', deleteTrade) //delete a trade      any issues with this in database?????

//tradesRouter.patch('/', updateTrade) //update field/add notes to a trade     which fields are updatable? only nullables?