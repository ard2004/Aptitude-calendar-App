import mongoose from "mongoose";
import jwt from "jsonwebtoken"
import Joi from "joi";

export const userSchema = new userSchema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

userSchema.methods.generateAuthToken = function () { // Here I have defined custom function "generateAuthToken()" that is attached to this mongoose document
    return jwt.sign({_id: this._id},process.env.JWTPRIVATEKEY)
};
const User = mongoose.model("users",userSchema)

export const validate = (user) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        email: Joi.string().email.required(),
        password: Joi.string.required()
    });
    return schema.validate(user);//the validate function is joi's validate
}