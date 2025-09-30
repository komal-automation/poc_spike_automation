
import * as dotenv from "dotenv"

import { db } from "../../src/poc2/db";
import { runEtlJob } from "../../src/poc2/etlJob";
import { s3 } from "../../src/poc2/s3";
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "chai";

let parsedEvent: any;
let event: any;

Given("the ETL job has run", async function () {
  await runEtlJob();
});

When("I fetch the event from S3", async function () {
  const bucket = process.env.REACT_APP_S3_BUCKET_NAME;
  const key = process.env.REACT_APP_S3_KEY;
  

  if (!bucket || !key) {
    throw new Error("S3 bucket or key environment variable is missing!");
  }

  console.log("Bucket:", bucket);
  console.log("Key:", key);

  const raw = await s3.getObject(bucket, key);
  parsedEvent = JSON.parse(raw);

  console.log("parsedEvent :", parsedEvent);

  event = {
    event_id: parsedEvent.event_id,
    event_name: parsedEvent.event_name,
    component_id: parsedEvent.component_id,
    timestamp: parsedEvent.timestamp,
    client_id: parsedEvent.client_id,
  };
});

Then("the event should be inserted into the stage_table", async function () {
  const insertedStage = await db.insertIntoStageLayer(event);
  expect(insertedStage).to.deep.equal(event)
});

Then("the extension should be inserted into the Key_values_table", async function () {
  const ext = parsedEvent.user;

  if(!ext){
  throw new Error(
 `User object is missing in S3 event! Full parsedEvent: ${JSON.stringify(parsedEvent)} `
  );
  }
  const user_id = ext.user_id;
  const govuk_signin_journey_id = ext.govuk_signin_journey_id;

  const insertedKey = { user_id, govuk_signin_journey_id };
  const result = await db.insertIntoStageLayerKeyValues("", insertedKey);

  expect(result).to.deep.equal({
    user: {
      user_id: "127.0.0.1",
      govuk_signin_journey_id: "91d4f41f-ccc4-4330-9241-20d3d2fba5bc",
    },
  });
});
