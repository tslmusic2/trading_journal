import { parse } from 'csv-parse/sync'
import validator from 'validator'
import type { DasCsvRow } from '../types/types.ts'

export function parseDasCsv(csvText:string): DasCsvRow[] {
 
    const requiredFields = [
        'Time',
        'Symbol',
        'Side',
        'Price',
        'Qty',
        'Account'
    ]


    const rows = parse(csvText, {
        columns: (headers: string[]) => {
            const missing = requiredFields.filter(
                column => !headers.includes(column)
            )

            if (missing.length > 0) {
                throw new Error(`Missing CSV columns: ${missing.join(', ')}`)
            }

            if (new Set(headers).size !== headers.length) {
                throw new Error('CSV contains duplicate column names')
            }

            return headers
        },
        skip_empty_lines: true,
        trim: true,
        max_record_size: 8 * 1024,
        bom: true,
        info: true
    }) as {
            record: Record<string, string>
            info: { lines: number }
        }[]


    if (rows.length > 20_000) {
        throw new Error('CSV exceeds the maximum of 20,000 executions')
    }
    // const array = ['Time': 09:30:00, 'Symbol': 'NVDA', 'Side': 'B']
    const dasCsvRows = rows.map(({record, info}) => {
        const {
            Time,
            Symbol,
            Side,
            Price,
            Qty,
            Route,
            Broker,
            Account,
            Type
        } = record

        if (
            !Time||
            !Symbol ||
            !Side ||
            !Price ||
            !Qty ||
            !Account 
        ) {
            throw new Error(`CSV line ${info.lines}: Csv file is missing a required field`)
        }



        //'Time',
        if (
            typeof Time !== 'string' || 
            Time.trim().length === 0 ||
            !validator.isTime(Time, {hourFormat: 'hour24', mode: 'withSeconds'})
        ) {
            throw new Error(`CSV line ${info.lines}: Time must be a non empty string in valid HH:MM:SS format`)
        }

        //'Symbol',
        if (
            typeof Symbol !== 'string' || 
            Symbol.trim().length === 0 ||
            Symbol.length > 32
        ) {
            throw new Error(`CSV line ${info.lines}: Symbol must be a non empty string`)
        }

        //'Side',
        if (
            Side !== 'B' &&
            Side !== 'BC' &&
            Side !== 'S' &&
            Side !== 'SS'
        ) {
            throw new Error(`CSV line ${info.lines}: Side must be B, BC, S or SS`)
        }
       // 'Price',
        const priceRegex = /^(?!0(?:\.0{1,6})?$)(?:0|[1-9]\d{0,11})(?:\.\d{1,6})?$/
        if (!priceRegex.test(Price)) {
            throw new Error(`CSV line ${info.lines}: Invalid price format or precision`)
        }

       //'Qty'  ,
        if (!validator.isInt(Qty, { min: 1, max: 2_147_483_647})) {
            throw new Error(`CSV line ${info.lines}: Qty must be an integer between 1 and 2,147,483,647`)
        }

        //'Account'
        if (
            typeof Account !== 'string' || 
            Account.trim().length === 0 ||
            Account.length > 100
        ) {
            throw new Error(`CSV line ${info.lines}: Account must be a non empty string`)
        }
        


        const singleDasCsvRow: DasCsvRow = {
            row_number: info.lines,
            Time,
            Symbol,
            Side,
            Price,
            Qty: Number(Qty),
            Route: Route?.trim() || undefined,
            Broker: Broker?.trim() || undefined,
            Account,
            Type: Type?.trim() || undefined
        }
        return singleDasCsvRow

    })

    if (dasCsvRows.length === 0) {
        throw new Error('Csv file is empty')
    }

    return dasCsvRows

}