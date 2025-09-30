import { s3 } from "./s3";
import { db } from "./db";

export async function runEtlJob() {
  const bucket = process.env.REACT_APP_S3_BUCKET_NAME!;
  const key = process.env.REACT_APP_S3_KEY!;

  const raw = await s3.getObject(bucket, key);
  const event = JSON.parse(raw);

  console.log("Raw S3 content in ETL Job:", raw);
  console.log("Parsed event in ETL Job: ", event);

  await db.insertIntoStageLayer({
    event_id: event.event_id,
    event_name: event.event_name,
    component_id: event.component_id,
    timestamp: event.timestamp,
    client_id: event.client_id,
  });

  if (!event.user) {
    throw new Error(`User object is missing in S3 event! Full event: ${raw}`);
  }

  await db.insertIntoStageLayerKeyValues(event.event_id, event.user);
}




 


 