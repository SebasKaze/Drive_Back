import { Router } from "express";

import{
    loginUsers
}from '../controllers/usersController.js'

const router = Router();



router.post("/login", verUsusarios);

export default router;