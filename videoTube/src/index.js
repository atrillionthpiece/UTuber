import { app } from "./app.js";
import "dotenv/config"
import logger from "./logger.js";
import morgan from "morgan";
import cors from "cors";
import mongodb from "./db/index.js";

//port
const port = process.env.PORT || 4000;


//server listening
mongodb()
.then(()=> {
  app.listen(port, ()=> {
     console.log(`server is live at ${port}`);
  })
})
.catch((err)=> {
  console.log("mongodb connection error")
})