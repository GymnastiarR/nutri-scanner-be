import { Router } from "express";
import AuthController from "./controllers/AuthController";
import ProfileController from "./controllers/ProfileController";
import { authorize, Role } from "./middlewares/authorization";
import ScanLabel from "./controllers/ScanLabel";
import multer from "multer";

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

const router = Router();

router.post("/login", AuthController.login);
router.post("/register", AuthController.register);
router.get("/profile", authorize([Role.USER]), ProfileController.get);
router.get("/scan/history", authorize([Role.USER]), ScanLabel.get);
router.post("/scan", ScanLabel.Scan);

export default router;
