import mongoose from "mongoose";
import apierror from "../utils/apierror.js"
import { ApiError } from "../../../22-mega-project/4-video-tube/src/utils/ApiError.js";

const errorHandler = (err,req, res, next) => {
    let error = err;

    if(!(error instanceof apierror)){
        const statuscode = error.statusCode || error instanceof mongoose.Error ? 400:500;

        const message = error.message || "something went wrong"
        error = new apierror(statuscode, message, error?.errors || [], err.stack)

    }

    const response = {
        ...error,
        message: error.message,
        ...(process.env.NODE_ENV === "development" ? {
            stack: error.stack
        } : {})
    }
}

export default errorHandler;