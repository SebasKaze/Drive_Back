import { Router } from "express";

import{
    createTestUsers
}from '../controllers/seedUsers.controlles.js'

const router = Router();



router.post("/seeds", createTestUsers);

export default router;