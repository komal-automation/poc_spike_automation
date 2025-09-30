// checkEnv.js
import * as dotenv from "dotenv";

// Load .env variables
dotenv.config();

console.log("REACT_APP_S3_BUCKET_NAME:", process.env.REACT_APP_S3_BUCKET_NAME);
console.log("REACT_APP_AWS_ACCESS_KEY_ID:", process.env.REACT_APP_AWS_ACCESS_KEY_ID);
console.log("REACT_APP_AWS_REGION:", process.env.REACT_APP_AWS_REGION);