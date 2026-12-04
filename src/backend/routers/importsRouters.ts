import express from 'express'
import { importDasCsv } from '../handlers/imports/importDasCsv.ts'
import { upload } from '../middleware/csvUpload.ts'
import { requireAuth } from '../middleware/requireAuth.ts'

export const importsRouter = express.Router()

importsRouter.use(requireAuth)

importsRouter.post('/', upload.single('file'), importDasCsv)   //does all the steps below


/*
1. POST /api/imports
Receive the DAS CSV, selected trading date, and fee settings

2. Parse and validate CSV
Check columns, data types, quantities, execution sides, account identifiers, and duplicates

3. Create import record
INSERT into imports and retrieve the newly generated import ID

4. Store individual executions
INSERT validated rows into executions, referencing the import and matching trading accounts

5. Reconstruct trades
Group entries and exits, create or update trades, and populate trade_executions

6. Return import result
Report imported execution counts, reconstructed trades, and any unresolved data



importDasCsv                handler	           Coordinate the HTTP request and response
parseDasCsv                 utility	           Convert the uploaded CSV into validated execution data
saveExecutions              function	       Store the individual execution records
reconstructTrades           function	       Determine completed and open trades from executions
saveReconstructedTrades     function	       Insert/update trades and their execution allocations
*/