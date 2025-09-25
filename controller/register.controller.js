import { User, validate } from "../model/user.js"
import bcrypt from "bcrypt"
import express from "express"
import { Router } from "express"
import { logRequestBody } from "../utils/logger.js"
export const router = Router()

router.post("/", async (req, res) => {
    try {
        validate(req.body)
        let user = await User.findOne({email: req.body.email})
        if (user) return res.status(400).send("User already registered")
        
        user = new User(req.body)
        const salt = await bcrypt.genSalt(Number(process.env.SALT))
        user.password = await bcrypt.hash(user.password, salt)
        await user.save();
        res.send(user);
    } catch (e) {
        console.log(`Error at d_x.js`)
        logRequestBody(e.details[0], "Error of d_x.js")
    }
})