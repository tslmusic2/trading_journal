import assert from "node:assert";
import test from "node:test";
import { registerUser } from "./registerUser.ts";
import { app } from '../../server.ts'
import request from 'supertest'


test('Successfully registers a new user', async () => {

    const response = await request(app)
        .post('/api/auth/register')
        .send({
            email: 'example@email.com',
            password: 'testPa$$word'
        })

    assert.equal(response.status, 201)
    assert.equal(response.body.message, `${response.body.email} was registered successfully`)
})


test('Test a user Registering an email, password', () => {

    const registerUserRequest ={
        email: 'example@email.com',
        password: 'testPa$$word'
    }

    const response = 201
    
 //   const result = registerUser(registerUserRequest, response)



//    assert.equal(user, )
})


