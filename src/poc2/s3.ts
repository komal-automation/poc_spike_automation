import { s3Client } from "./s3Client";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { Readable } from "stream";

async function streamToString(stream: Readable): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: any[] = [];
    stream.on("data", (chunk) => chunks.push(chunk));
    stream.on("error", reject);
    stream.on("end", () => resolve(Buffer.concat(chunks).toString("utf-8")));
  });
}
export const s3 = {
  async getObject(bucket: string, key: string) {
    const command = new GetObjectCommand({ Bucket: bucket, Key: key });
    const response = await s3Client.send(command);
    if (!response.Body) throw new Error("Empty S3 object body");

    return streamToString(response.Body as Readable);
  },
};