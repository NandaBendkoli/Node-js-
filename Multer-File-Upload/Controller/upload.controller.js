// upload the file 
import multer from "multer"

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "_" + file.originalname)
    }
});

// filter of file

const fileFilter = (req, file, cb) => {

    if (file.mimetype === 'image/jpeg') {
        cb(null, true);
    }
    else {
        cb(new Error("Only images of jpg are allowed"))
    }

}
export const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }
})