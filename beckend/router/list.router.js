import express from "express"
import { create, deleteby, fetch, fetchId, updateBy } from "../controller/list.controller.js";
import multer from "multer";

const upload = multer({ dest: "public" })

const router = express.Router();
router.post("/create", upload.single("image"), create);
router.get("/fetch/:id", fetchId)
router.get("/fetch", fetch);
router.delete("/delete/:id", deleteby)

router.patch("/update/:id", upload.none(), updateBy);

export default router;


