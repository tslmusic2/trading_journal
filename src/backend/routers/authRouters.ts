import express from 'express'
import { registerUser } from '../handlers/auth/registerUser.ts'
import { loginUser } from '../handlers/auth/loginUser.ts'
import { logoutUser } from '../handlers/auth/logoutUser.ts'

export const authRouter = express.Router()


authRouter.post('/register', registerUser) //register user
authRouter.post('/login', loginUser) //login user
authRouter.post('/logout', logoutUser) //logout user