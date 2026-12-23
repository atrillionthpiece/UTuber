import apiresponse from "../utils/apiresponse.js"
import asynchandler from "../utils/asynchandler.js"

const HealthCheck = asynchandler(async (req, res) =>{
    return res
        .status(200)
        .json(new apiresponse(200, "OK", "Everything is Working Fine"));
})

export default HealthCheck;