import Team from "../models/Team.js";
import Admin from "../models/Admin.js";

class TeamController {
    // Create team member (Admin only)
    async createTeamMember(req, res) {
        try {
            const userId = req.user.id;
            const user = await Admin.findById(userId);
            if (!user) {
                return res.status(400).json({ message: "User not found" });
            }
            const { name, role, bio } = req.body;
            const image = req.file.filename;
            const teamMember = await Team.create({ name, role, bio, image });
            await teamMember.save();
            return res.status(201).json({ teamMember });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Get all team members
    async getAllTeamMembers(req, res) {
        try {
            const teamMembers = await Team.find();
            return res.status(200).json({ teamMembers });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Get team member by ID
    async getTeamMemberById(req, res) {
        try {
            const teamMember = await Team.findById(req.params.id);
            if (!teamMember) {
                return res.status(404).json({ message: "Team member not found" });
            }
            return res.status(200).json({ teamMember });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Update team member (Admin only)
    async updateTeamMember(req, res) {
        try {
            const userId = req.user.id;
            const user = await Admin.findById(userId);
            if (!user) {
                return res.status(400).json({ message: "User not found" });
            }
            const teamMember = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!teamMember) {
                return res.status(404).json({ message: "Team member not found" });
            }
            await teamMember.save();
            return res.status(200).json({ teamMember });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Delete team member (Admin only)
    async deleteTeamMember(req, res) {
        try {
            const userId = req.user.id;
            const user = await Admin.findById(userId);
            if (!user) {
                return res.status(400).json({ message: "User not found" });
            }
            const teamMember = await Team.findByIdAndDelete(req.params.id);
            if (!teamMember) {
                return res.status(404).json({ message: "Team member not found" });
            }
            return res.status(200).json({ message: "Team member deleted" });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}

export default new TeamController();
