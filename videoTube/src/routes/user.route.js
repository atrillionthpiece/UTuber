import {Router} from "express";
import UserRegistration from "../controller/user.controllers.js";

const router = Router();

router.route("/register").post(upload.fields([
        {
            name: "avatar",
            maxCount: 1
        }, 
        {
            name: "coverImage",
            maxCount: 1
        }
    ]),
    UserRegistration);

export default router;
