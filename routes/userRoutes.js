import {addToPlaylist, getUserPlaylist, removeFromPlaylist} from "../controllers/playlistController.js";
import {checkJwtAuth0} from "../middlewars/auth0.js";
import express from "express";


const router = express.Router();


//Add to playlist
router.get("/playlist", checkJwtAuth0, getUserPlaylist);

//Add to playlist
router.post("/addtoplaylist", checkJwtAuth0, addToPlaylist);

//remove from playlist
router.delete("/removefromplaylist", checkJwtAuth0, removeFromPlaylist);


export default router;
