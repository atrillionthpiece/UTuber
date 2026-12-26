import express from "express";
import "dotenv/config"
import logger from "./logger.js";
import morgan from "morgan";
import cors from "cors";
import cookieparser from "cookie-parser";


const app = express();

//logger
const morganFormat = ":method :url :status :response-time ms";
app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);

//cors configuration 
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    Credentials:  true
  })
)

//common middleware
app.use(express.json({limit : "16kb"}))
app.use(express.urlencoded({extended: true , limit : "16kb"}))
app.use((express.static("public")))
app.use(cookieparser())

//Routes 
//importing routes
import healthchecktouter from "./routes/HealthCheck.router.routes.js"
import UserRegistration from "./routes/user.route.js"
import errorHandler from "./middleware/error.middleware.js";


//HealthCheck Routes
app.use("/app/v1/healthCheck", healthchecktouter);
app.use("/app/v1/user/", UserRegistration);


app.use(errorHandler)
export { app };