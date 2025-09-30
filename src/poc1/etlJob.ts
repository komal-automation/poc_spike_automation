import { s3 } from "./s3";
import { db } from "./db";
import { GetObjectCommand } from "@aws-sdk/client-s3";
//import { main } from "./test";

export async function runEtlJob() {
  const raw = await s3.getObject("_bucket", "_key");

  const event = JSON.parse(raw);
   //console.log("The event is " , event);
   
  await db.insertIntoStageLayer({
  event_id: event.event_id,
  event_name: event.event_name,
  component_id: event.component_id,
  timestamp: event.timestamp,
  client_id: event.client_id,
  });

  await db.insertIntoStageLayerKeyValues(event.event_id, event.user);
}

 


 


 