import express from "express";
import { posthWorker, loginWorker } from "../controollers/worker.contoller"

const router = express.Router();

router.post("/login", loginWorker);
router.post("/", posthWorker);

export default router;
