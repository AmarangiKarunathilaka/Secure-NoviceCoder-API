import express from "express";
import {contact, courseRequest} from "../controllers/otherControllers.js";
import {checkJwtAuth0} from "../middlewars/auth0.js";

const router = express.Router();

// // contact form
router.post('/contact', contact)

// // Request form
router.post('/courserequest', checkJwtAuth0, courseRequest)

export default router;