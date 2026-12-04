import express from 'express'
import { requireAuth } from '../middleware/requireAuth.ts'


export const tradesRouter = express.Router()

tradesRouter.use(requireAuth)



//tradesRouter.get('/', getTrades) //get all trades    //needs to turn executions into trades //add filters and sorting here??

//tradesRouter.get('/:id', getSingleTrade) //get 1 trade


// 1 tradesRouter.patch('/:id/exclude', excludeTrade) //turns excluded_from_stats to true or false

// 3 tradesRouter.patch('/', updateTrade) //update ONLY  stoploss_price, premarket_grade, notes