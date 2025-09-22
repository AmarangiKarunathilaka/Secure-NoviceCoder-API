import express from "express";

import {addToPlaylist, removeFromPlaylist,} from "../controllers/userControllers.js";
import {checkJwtAuth0} from "../middlewars/auth0.js";

const router = express.Router();


//Add to playlist
router.post("/addtoplaylist", checkJwtAuth0, addToPlaylist);

//remove from playlist
router.delete("/removefromplaylist", checkJwtAuth0, removeFromPlaylist);


export default router;
