import express from "express";
import {
    deleteCodeSnippet,
    getAllCodeSnippets,
    getCodeSnippetById,
    saveCodeSnippet,
    updateCodeSnippet,
} from "../controllers/codeController.js";
import {checkJwtAuth0, checkScopesAuth0} from "../middlewars/auth0.js";

const router = express.Router();


router.get("/codes", checkJwtAuth0, getAllCodeSnippets);
router.get("/codes/:id", checkJwtAuth0, getCodeSnippetById);
router.post("/codes", checkJwtAuth0, checkScopesAuth0("create:codes"), saveCodeSnippet);
router.put("/codes/:id", checkJwtAuth0, checkScopesAuth0("update:codes"), updateCodeSnippet);
router.delete("/codes/:id", checkJwtAuth0, checkScopesAuth0("delete:codes"), deleteCodeSnippet);

export default router;
