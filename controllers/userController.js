import User from "../models/user.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()
export async function createUser(req,res){

    try{

        const passwordHash = bcrypt.hashSync(req.body.password, 10)

        const newUser = new User(
            {
                email : req.body.email,
                firstName : req.body.firstName,
                lastName : req.body.lastName,
                password : passwordHash
            }
        )
   
        await newUser.save();
        res.status(201).json({
            message : "User created sucssefully"
        })

    }catch(e){
        res.status(500).json({
            message : "Error creationg user"
        })

    }
}

export async function loginUser(req,res) {

    try{
        const user = await User.findOne(
            {
                email : req.body.email
            }
        )

        if(user == null){
            res.status(404).json({
                message : "user not found"
            })
        }else{
            const isPasswordCorrect = bcrypt.compareSync(req.body.password,user.password);
            if(isPasswordCorrect){
                // res.json({
                //     message : "login succesfull"
                //});

                const payload = {
                    email : user.email,
                    firstName : user.firstName,
                    lastName : user.lastName,
                    isAdmin : user.isAdmin,
                    isBlocked : user.isBlocked,
                    image : user.image
                } 

                const token = jwt.sign(payload,process.env.JWT_SECRET_KEY,
                    {
                        expiresIn : "48h"
                    })

                res.json({
                    token : token,
                    isAdmin : user.isAdmin
                })
            }else{
                res.status(401).json({
                    message : "invalide passord"
                })
            }
        }
    }catch(e){
        res.status(500).json({
            message : "error login"
        })

    }
    
}

export function isAdmin(req){
    if(req.user != null && req.user.isAdmin){
        return true;
    }else{
        return false;
    }  
}