import mongoose from "mongoose";
import validator from 'validator';
const  contactSchema =  new mongoose.Schema({
    name:{
        type:String,
        required:true,
        validator:{
            validator:validator.isAlpha,
            message:"Please enter a valid name"
        }
    },
    email:{
        type:String,
        required:true,
        unique:true,
        validator:{
            validator:validator.isEmail,
            message:"Please enter a valid email"
        }
    },
    subject:{
        type:String,
        required:true,
        validator:{
            validator:validator.isAlpha,
            message:"Please enter a valid subject"
        }


    },
    message:{
        type:String,
        required:true,
        validator:{
            validator:validator.isAlpha,
            message:"Please enter a valid message"
        }
    }
},{
    timestamps:true
});
const Contact = mongoose.model("Contact",contactSchema);
export default Contact;
