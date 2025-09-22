import express from "express";
import {checkJwtAuth0, checkScopesAuth0} from "../middlewars/auth0.js";
import {getDashboardStats} from "../controllers/otherControllers.js";

const router = express.Router();


//Get the dashboard stats
router.get('/admin/stats', checkJwtAuth0, checkScopesAuth0("read:admin_stats"), getDashboardStats)


export default router;
