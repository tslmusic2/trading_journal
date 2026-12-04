import type { Request, Response } from "express";
import { parseDasCsv } from "../../utilities/parseDasCsv.ts";

export async function importDasCsv(req:Request, res:Response): Promise<void> {


    if (req.file === undefined) {
        res.status(400).json({message: 'No data has been uploaded'})
        return
    }

    const csvText = req.file.buffer.toString('utf8')  //contains the file's bytes. 
                                                //.toString('utf8') converts those bytes into a JavaScript string

    try {                                           
        const parsedCsvFile = parseDasCsv(csvText)

    } catch(err) {
        console.error(err)
        res.status(400).json({message: 'Invalid CSV file format'})
        return
    }

    //SQL transaction connection try catch
    try {

        
    } catch(err) {
        //ROLLBACK COMMAND
        console.error(err)
        res.status(400).json({message: 'Database Error'})
        return
    }


}