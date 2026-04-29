import { Router } from "express";
import { login, register} from "../controllers/user.controller.js";
import multer from "multer";
import { uploadProfilePicture } from "../controllers/user.controller.js";
const router = Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
      cb(null, file.originalname);
    },
  });
  
  const upload = multer({ storage: storage });

router.route("/upload").post(
  upload.single("profilePicture"),
  uploadProfilePicture
);


router.route("/register").post(register);
router.route("/login").post(login)

export default router;