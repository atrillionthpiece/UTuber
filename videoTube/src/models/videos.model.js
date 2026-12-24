//import mogoose and schema 
import mongoose, {Schema} from "mongoose";
import bcrypt from "bcrypt";

//initialised schema for videshema we do this way to avoid writing schema every time.
const VideoSchema = new Schema({
    videoFile : {
        type : string, //cloudinary url
        required: true
    }, 
    thumbnail :{
        type: string, 
        required: true
    },
    description:{
        type: string,
        required: true
    },
    views:{
        type : Number,
        default : 0
    },
    duration :{
        type : string,
        required: true,
    },
    isPublished:{
        type : Boolean,
        default: true
    },
    owner :{// here we dont use an array bcz owner can only be one. not like the watch history type.
        type : Schema.Types.ObjectId,
        ref: "user"
    }
    

},
{timestamps:true} //this will automatically create the field of created and updated at.
)

userSchema.pre("save", async function next(){
    if (!this.modified("password")) return next()

    this.password = bcrypt.hash(this.password, 10)

    next();
})


userSchema.methods.isPasswordCorrect= async function (password){
    return await bcrypt.compare(password, this.password)
}



//mongoose.model turns a schema into a model, the object you use to read and write one MongoDB collection.
export const Video = mongoose.model("Video", VideoSchema); 