import express from "express";
import { register, login, getAllUsers } from "../controllers/userController.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import validateRole from "../middleware/validateRoleMiddleware.js";
import { authMiddleware, emaiExiste } from "../middleware/athMeddelwar.js";

const router = express.Router();

router.post("/register", validateRole, emaiExiste, register);
router.post("/login", login);

// route admin pour lister tous les utilisateurs
router.get("/all", authMiddleware, roleMiddleware, getAllUsers);
// router.get("/all", authMiddleware, roleMiddleware("user"), getAllUsers);

export default router;
