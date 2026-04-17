import multer from "multer";
import path from "path";
import fs from 'fs';

const dir = 'public/Image';
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/Image')
    },
    filename: function (req, file, cb) {
        const randomNum = Math.floor(Math.random() * 100);
        cb(null, `${Date.now()}${randomNum}${path.extname(file.originalname)}`);
    }
})

export const image = multer({ storage })