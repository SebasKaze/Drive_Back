import { Router } from "express";

import{
    verUsusarios,
}from '../controllers/cuenta.controllers.js'

const router = Router();



router.get("/login", verUsusarios);

export default router;
