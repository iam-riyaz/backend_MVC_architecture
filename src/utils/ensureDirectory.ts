import path from "path";
import * as fs from "fs";




const pathDirectory = path.join(__dirname, "./public");

export const ensureDirectory = (pathDiretory:string) => {
  if (!fs.existsSync(pathDiretory)) {
    fs.mkdirSync(pathDiretory);
  }
};