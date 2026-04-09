import express from "express"
import Controller from "../controllers/user-Controller.js";
const router = express.Router();

router.get('/home',Controller.getHomePage)
router.get('/experience',Controller.getExperience)
router.get('/qualifications',Controller.getQualifications)
router.get('/projects',Controller.getProjects)
router.get('/contact',Controller.getContact)
router.post('/contact', Controller.postContact);

export default router