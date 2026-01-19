import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
class UserController {
    // to register the user 
    async register(req, res) {
        try {
              const {firstname, lastname, username, email, password, city, state, country, zip, phone, emergencyNumber, postalAddress, gender} = req.body;
              const user = await User.findOne({email});
              if(user){
                  return res.status(400).json({message:"User already exists"});
              }
              const hashedPassword = await bcrypt.hash(password, 10);
                     
              // for user profile  
                let picURL;
              if (gender.toLowerCase() === "male") {
    picURL = `https://avatar.iran.liara.run/public/boy?username=${username}`;
} else if (gender.toLowerCase() === "female") {
    picURL = `https://avatar.iran.liara.run/public/girl?username=${username}`;
} else {
    picURL = `https://avatar.iran.liara.run/public/other?username=${username}`;
}

              const newuser = await User.create({firstname, lastname, username, email, password: hashedPassword, city, state, country, zip, phone, emergencyNumber, postalAddress, profilePicture:picURL,gender});
                 await newuser.save()
              return res.status(201).json({message:"User created successfully"});   
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Internal server error"});

            
        }
    }
    // to login
    async login(req, res) {
        try {
            const {email, password} = req.body;
            const user = await User.findOne({email});
            if(!user){
                return res.status(400).json({message:"User not found"});
            }
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if(!isPasswordValid){
                return res.status(400).json({message:"Invalid password"});
            }
            const token = jwt.sign({id: user._id, email: user.email}, process.env.JWT_SECRET, {expiresIn: "1h"});
            
            // Return user data along with token
            const userData = {
                _id: user._id,
                firstname: user.firstname,
                lastname: user.lastname,
                username: user.username,
                email: user.email,
                city: user.city,
                state: user.state,
                country: user.country,
                zip: user.zip,
                phone: user.phone,
                emergencyNumber: user.emergencyNumber,
                postalAddress: user.postalAddress,
                profilePicture: user.profilePicture,
                gender: user.gender,
                role: user.role
            };
            
            res.status(200).cookie("token", token, {httpOnly: true}).json({
                message:"User logged in successfully",
                token,
                user: userData
            });
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Internal server error"});
        }
    }
    // to logout
    async logout(req, res) {
        try {
            return res.status(200).clearCookie("token").json({message:"User logged out successfully"});
        } catch (error) {
            return res.status(500).json({message:"Internal server error"});
        }
    }
    // to getUserProfile
    async getUserProfile(req, res) {
        try {
            console.log('Fetching profile for user ID:', req.user.id);
            const user = await User.findById(req.user.id);
            if(!user){
                console.log('User not found with ID:', req.user.id);
                return res.status(400).json({message:"User not found"});
            }
            console.log('User found:', user.email);
            return res.status(200).json({user});
        } catch (error) {
            console.error('Error fetching user profile:', error);
            return res.status(500).json({message:"Internal server error"});
        }
    }
    // 
    async updateUserProfile(req, res) {
        try {
            const user = await User.findById(req.user.id);
            if(!user){
                return res.status(400).json({message:"User not found"});
            }
            user.firstname = req.body.firstname;
            user.lastname = req.body.lastname;
            user.username = req.body.username;
            user.gender = req.body.gender;
            user.password = req.body.password;
            user.email = req.body.email;
            user.city = req.body.city;
            user.state = req.body.state;
            user.country = req.body.country;
            user.zip = req.body.zip;
            user.phone = req.body.phone;
            user.emergencyNumber = req.body.emergencyNumber;
            user.postalAddress = req.body.postalAddress;
            user.profilePicture = req.body.profilePicture;
            await user.save();
            return res.status(200).json({user});
        } catch (error) {
            return res.status(500).json({message:"Internal server error"});
        }
    } 
}
export default new UserController();

