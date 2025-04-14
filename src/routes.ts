import { Router } from "express";
import AuthController from "./controllers/AuthController";
import ProfileController from "./controllers/ProfileController";
import { authorize, Role } from "./middlewares/authorization";
import multer from "multer";
import { AuthUseCase } from "./usecases/AuthUseCase";
import { UserRepository } from "./repositories/UserRepository";
import { TokenManagerService } from "./services/TokenManagerService";
import { ProfileUseCase } from "./usecases/ProfileUseCase";
import { NutritionLabelRepository } from "./repositories/NutritionLabelRepository";
import NutritionLabelController from "./controllers/ScanLabel";
import { NutritionLabelUseCase } from "./usecases/NutritionLabelUseCase";

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

const router = Router();

router.head("");

const userRepository = new UserRepository();
const tokenManagerService = new TokenManagerService();
const authUseCase = new AuthUseCase(userRepository, tokenManagerService);
const authController = new AuthController(authUseCase);

router.post("/login", authController.login.bind(authController));
router.post("/register", authController.register.bind(authController));
router.get("/logout", authorize(), AuthController.logout);

const profileUseCase = new ProfileUseCase(userRepository);
const profileController = new ProfileController(profileUseCase);

// router.post("/token/refresh", AuthController.refreshToken);
router.get(
  "/profile",
  authorize(),
  profileController.get.bind(profileController)
);
router.put(
  "/profile",
  authorize(),
  profileController.update.bind(profileController)
);

const nutritionLabelRepository = new NutritionLabelRepository();
const nutritionLabelUseCase = new NutritionLabelUseCase(
  nutritionLabelRepository
);
const nutritionLabelController = new NutritionLabelController(
  nutritionLabelUseCase
);

router.get(
  "/scan/history",
  authorize(),
  nutritionLabelController.getAll.bind(nutritionLabelController)
);
router.post(
  "/scan",
  nutritionLabelController.scan.bind(nutritionLabelController)
);
router.post(
  "/scan/result/sync",
  authorize(),
  nutritionLabelController.sync.bind(nutritionLabelController)
);
router.post(
  "/scan/result",
  authorize(),
  nutritionLabelController.create.bind(nutritionLabelController)
);

export default router;
