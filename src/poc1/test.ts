
import {dotenv} from "dotenv"
import { s3 } from "./s3Client";
import { PutObjectCommand } from "@aws-sdk/client-s3";

//  export async function main(){
  dotenv.cofig();

 beforeAll(async ()=> {

 
  const result = await s3.send(
          
  new PutObjectCommand({
    Bucket: process.env.S3_BUCKET!,
    Key: "raw/test.json",
    Body: JSON.stringify({ foo: "bar" }),
    
})

);
console.log("S3 response:", result);
 })
 
// console.log("S3 response:", result);
// }

// main().catch(console.error);



