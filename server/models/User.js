import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstname: {
      type: String,
      required: true,
      trim: true,
   
    },
    lastname: {
      type: String,
      required: true,
      trim: true,
     
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    
    },
    password: {
      type: String,
      required: true,
     // minlength: 6,
     // maxlength: 12,
      
    },
    city: {
      type: String,
      required: true,
    
    },
    state: {
      type: String,
      required: true,
   
    },
    country: {
      type: String,
      required: true,
    
    },
    zip: {
      type: String,
      required: true,
    
    },
    phone: {
      type: String,
      required: true,
   
    },
    emergencyNumber: {
      type: String,
      required: true,
     
    },
    postalAddress: {
      type: String,
      required: true,
      trim: true
    },
    profilePicture: {
      type: String,
      required: true,
    
    },
    otp: {
      type: String,
       
    },
    gender: {
      type: String,
      required: true,
      
    },
      role:{
        type:String,
        default:"user"
      }
    },
  
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
