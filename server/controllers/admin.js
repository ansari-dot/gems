import Admin from '../models/Admin.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
class AdminController {
    async createAdmin(req, res) {
        try {
            const { name, email, password,gender } = req.body;
             // make sure that only one admin can be created
             const admin = await Admin.findOne({ email });
             if (admin) {
                 return res.status(400).json({ message: "Admin already exists" });
             }
              const hashedPassword = await bcrypt.hash(password, 10);
                 // for user profile  
                let picURL;
              if (gender.toLowerCase() === "male") {
    picURL = `https://avatar.iran.liara.run/public/boy?username=${name}`;
} else if (gender.toLowerCase() === "female") {
    picURL = `https://avatar.iran.liara.run/public/girl?username=${name}`;
} else {
    picURL = `https://avatar.iran.liara.run/public/other?username=${name}`;
}

            const newadmin = await Admin.create({ name, email,password:hashedPassword,image:picURL,gender });
              await newadmin.save();
            return res.status(201).json({message:"Admin created successfully"});
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }
    // to login 
    async loginAdmin(req, res) {
        try {
            const { email, password } = req.body;
            const admin = await Admin.findOne({ email });
            if (!admin) {
                return res.status(400).json({ message: "Admin not found" });
            }
            const isPasswordValid = await bcrypt.compare(password, admin.password);
            if (!isPasswordValid) {
                return res.status(400).json({ message: "Invalid password" });
            }
            
            const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET);
            res.cookie("token", token);
            return res.status(200).cookie("token", token,{
                httpOnly:true,
                secure:true,
                sameSite:"strict",
                maxAge:2*60*60*1000 // 2 hours
            }).json({ admin,
                token,
                message:"Admin logged in successfully"
             });
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }
    // to logout
    async logoutAdmin(req, res) {
        try {
            res.cookie("token", "", {
                httpOnly: true,
                secure: true,
                sameSite: "strict",
                maxAge: 0
            });
            return res.status(200).json({ message: "Admin logged out successfully" });
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }   
    // to update the admin profile 
    async updateAdminProfile(req, res) {
        try {
            const admin = await Admin.findById(req.user.id);
            if (!admin) {
                return res.status(400).json({ message: "Admin not found" });
            }
            admin.name = req.body.name;
            admin.email = req.body.email;
            admin.password = req.body.password;
            await admin.save();
            return res.status(200).json({ message:"Admin updated successfully" });
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }
    // get profile
    async getAdminProfile(req, res) {
        try {
            const userId = req.user.id;
            const admin = await Admin.findById(userId);
            if (!admin) {
                return res.status(400).json({ message: "Admin not found" });
            }
            return res.status(200).json({ admin });
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }

}
export default new AdminController();
