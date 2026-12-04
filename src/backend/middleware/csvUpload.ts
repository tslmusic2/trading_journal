import multer from 'multer'
import type { ErrorRequestHandler } from 'express'


export const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1,
        fields: 5,
        parts: 6,
        fieldSize: 1024
    }
})



export const uploadErrorHandler: ErrorRequestHandler = (err, req, res, next) => {

    if (err instanceof multer.MulterError) {

        if (err.code === 'LIMIT_FILE_SIZE') {
            res.status(413).json({
                message: 'CSV file exceeds the 2 MB upload limit'
            })
            return
        }

        res.status(400).json({
            message: 'Invalid file upload'
        })
        return
    }

    next(err)
}
