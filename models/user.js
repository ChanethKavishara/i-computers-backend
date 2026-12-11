import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        email : {
            type : String,
            required : true,
            unique : true
        },
        firstName : {
            type : String,
            required : true
        },
        lastName : {
            type : String,
            required : true
        },
        password : {
            type : String,
            required : true
        },
        isAdmin : {
            type : Boolean,
            required : true,
            default : false
        },
        isBlock : {
            type : Boolean,
            required : true,
            default : false
        },
        isEmailVerify : {
            type : Boolean,
            required : true,
            default : false
        },
        Image : {
            type : String,
            default : "/images/default-profile.png"
        }
    }

)
const User = mongoose.model("User",userSchema);

export default User;