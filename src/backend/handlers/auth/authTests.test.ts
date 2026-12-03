import assert from "node:assert";
import test from "node:test";
import { registerUser } from "./registerUser.ts";
import { app } from '../../server.ts'
import request from 'supertest'
import { validateNewAccountPostPatch } from "../../middleware/validateNewAccountPostPatch.ts";



    //tests validateNewAccountPostPatch request
test('Rejects invalid account type', () => {
    const result = validateNewAccountPostPatch({
        account_type: 'demo'
    })

    assert.equal(result.valid, false)
})


/*Validator	Valid Live account	valid: true
Validator	Invalid account type	valid: false
Validator	Missing required POST field	Handler rejects with 400

POST account	Duplicate account	409
POST account	No authenticated user	401
GET accounts	Accounts found	200, correct accounts
GET accounts	No accounts found	200, empty array*/

//POST account	Successful insertion	201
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



