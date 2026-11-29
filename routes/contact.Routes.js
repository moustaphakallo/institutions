import { Router } from "express";
import { createContact, getHealth } from "../controllers/contact.Controller.js";

const router = Router();

router.get("/health", getHealth);
router.post("/contact", createContact);

export default router;
