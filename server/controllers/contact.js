import Contact from "../models/Contact.js";
import Admin from "../models/Admin.js";
class ContactController {
    async createContact(req, res) {
        try {
            const { name, email, message,subject } = req.body;
            const contact = await Contact.create({ name, email, message,subject });
            await contact.save();
            return res.status(201).json({ contact });
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }
    // to get all contact (Admin only)
    async getAllContact(req, res) {
        try {
            const userId = req.user.id;
            const user = await Admin.findById(userId);
            if(!user){
                return res.status(400).json({message:"User not found"});
            }
            const contact = await Contact.find();
            return res.status(200).json({ contact });
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }
    // to delete the contact (Admin only)
    async deleteContact(req, res) {
        try {
            const userId = req.user.id;
            const user = await Admin.findById(userId);
            if(!user){
                return res.status(400).json({message:"User not found"});
            }
            const contact = await Contact.findByIdAndDelete(req.params.id);
            await contact.remove();
            return res.status(200).json({contact});
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}
export default new ContactController();
