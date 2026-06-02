import express from "express";
import{
    login,
    signup,
    getUsers,
    updateUser,
    deleteUser,
} from "../Controllers/userController.js";
// import router from "./StockOutRoutes.js";

const router = express.Router();

router.post("/login", login);
router.post("/signUp", signup);
router.get("/getUsers", getUsers);
router.put("/updateUsers/:id", updateUser);
router.delete("/deleteUsers/:id", deleteUser);

export default router;