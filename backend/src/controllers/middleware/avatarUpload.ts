import multer from "multer"
import { v7 as uuidv7 } from "uuid"
import path from "node:path"

const MIME_EXT: Record <string, string> = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/gif": "gif"
}

const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        const ext = MIME_EXT[file.mimetype]
        cb(null, `${uuidv7()}.${ext}`)
    }
})

export default multer({
    storage,
    limits: { fileSize: 2 * 1024 * 1024, files: 1},
    fileFilter: (req, file, cb) => {
        if (MIME_EXT[file.mimetype]) cb(null, true)
            else cb(new Error("Sorry dude, but only png, jpg, webp or gif can be your beautiful profile pic."))
    }
})