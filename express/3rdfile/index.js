import fsn from "fs"
import fs from "fs/promises"
import path from "path"

const basepath = "C:/Users/HP/Desktop/Learning/html/express/3rdfile";

let files= await fs.readdir(basepath)

for (const item of files) {
    // console.log("running for ",item)
    let ext=item.split(".")[item.split(".").length-1]
    if (ext!="js" && ext!="json" && item.split(".").length>1){
        console.log(ext);   
        if (fsn.existsSync(path.join(basepath, ext))) {
            await fs.rename(path.join(basepath, item), path.join(basepath, ext, item));
            // path.join(basepath, ext, item)
            // • basepath: "C:/Users/HP/Desktop/Learning/html/express/3rdfile"
            // • ext: "jpg"
            // • item: "photo.jpg"
            // path.join() connects them with slashes in between and outputs:
            // "C:\Users\HP\Desktop\Learning\html\express\3rdfile\jpg\photo.jpg"
        } else {
            // Folder doesn't exist -> create it, then move the file
            await fs.mkdir(path.join(basepath, ext));
            await fs.rename(path.join(basepath, item), path.join(basepath, ext, item));
        }
    }
}