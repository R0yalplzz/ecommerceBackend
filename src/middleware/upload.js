// before working with multer first always make public folder(it is the common error that beginner does)
//(public folder is where the file gets store)

import multer from "multer";
import path from "path";

let limits = {
  fileSize: 1024 * 1024 * 2, //2Mb
  // the max file size (in bytes)
  // 1kb equal to 1024
};

let storage = multer.memoryStorage({
  destination: "uploads/",
  filename: (_, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

let fileFilter = (req, file, cb) => {
  let validExtensions = [
    ".webp",
    ".jpeg",
    ".jpg",
    ".JPG",
    ".JPEG",
    ".png",
    ".svg",
    ".doc",
    ".pdf",
    ".mp4",
    ".PNG",
  ];
  let originalName = file.originalname;

  let originalExtension = path.extname(originalName);

  let isValidExtension = validExtensions.includes(originalExtension);

  if (isValidExtension) {
    cb(null, true);
    // true = allow the file
    // null = no error
  } else {
    cb(new Error("File is not supported"), false);
    // false = reject the file
  }
};

//destination give the folder location where file is place

//filename give the name of file

const upload = multer({
  storage: storage, //we define the location in server where the file is store and control the fileName
  fileFilter: fileFilter, //we filter (generally) according to extension
  limits: limits, //we filter file according to its size
});

export default upload;

// vvvvvvvvvvvvvvvimp
//upload midddleware  does following thing
// 1) upload single image if upload.single is used  or upload multiple image if upload.multiple is used
//2) add body(to get req.body in file data you must use multer) and file(or files) to request ie you can get req.body and req.file
//3 note req.file for upload.singe and req.files for upload.array
//VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVIIIIIIMP
//you must use upload middler to get form data.

//in simpleword to use form data
//  add expressApp.use(urlencoded({ extended: true }));  at index.js file
//and use upload  middleware ( to get form data)

//to use this middleware
