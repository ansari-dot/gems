import express from 'express';
import { auth } from '../middleware/auth.js';
import TeamController from '../controllers/team.js';
import { upload } from '../utils/multer.js';

const router = express.Router();

// Create team member (Admin only, with image)
router.post('/team/create', auth, upload.single('teamImage'), TeamController.createTeamMember);

// Get all team members
router.get('/team/all', TeamController.getAllTeamMembers);

// Get team member by ID
router.get('/team/:id', TeamController.getTeamMemberById);

// Update team member (Admin only)
router.put('/team/update/:id', auth, TeamController.updateTeamMember);

// Delete team member (Admin only)
router.delete('/team/delete/:id', auth, TeamController.deleteTeamMember);

export default router;
