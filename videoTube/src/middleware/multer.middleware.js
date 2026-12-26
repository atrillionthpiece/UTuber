import multer from "multer";
import crypto from "crypto";


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, '/tmp/my-uploads')
  },
  VideoFile: function (req, file, cb) {
    //todo : changle file name -done 
    crypto.randomBytes(16, function (err, raw) {
      if (err) return cb(err)
      cb(null, file.fieldname + '-' + raw.toString('hex'))
    })
  }
})


export const uploads = multer(
    storage
)