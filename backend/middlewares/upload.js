import multer from "multer";
import { de } from "zod/locales";

//el archivo se guarda como un buffer (datos binarios) temporalmente en la memoria
const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,
    limits :{
        fileSize : 1024 * 1024

    }
});

export default upload;