import express from "express";
import {checkJwtAuth0, extractPermissions, requirePermission} from "../middlewars/auth0.js";
import {getDashboardStats} from "../controllers/otherControllers.js";

const router = express.Router();


//Get the dashboard stats
router.get('/admin/stats', checkJwtAuth0, extractPermissions, requirePermission("read:admin_stats"), getDashboardStats)


export default router;
