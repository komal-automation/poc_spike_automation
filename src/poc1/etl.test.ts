import { runEtlJob } from "./etlJob";
import { db } from "./db";
import { s3 } from "./s3";


describe("Raw-to-Stage ETL", () => {

  beforeAll(async () => {
    await runEtlJob();
  });

  it("should take event from S3 and write to stage + key_values tables", async () => {
    const s3Event = await s3.getObject("_bucket", "_key");
    
    const parsedEvent = JSON.parse(s3Event);

    const event = {
      event_id: parsedEvent.event_id,
       event_name: parsedEvent.event_name,
       component_id: parsedEvent.component_id,
       timestamp: parsedEvent.timestamp,
       client_id:parsedEvent.client_id,
    };

    const insertedStage = await db.insertIntoStageLayer({})
    expect(insertedStage).toEqual(event);

    const ext = parsedEvent.user;    
    const user_id = ext.user_id;
    const govuk_signin_journey_id = ext.govuk_signin_journey_id;

    const insertedKey = {
        user_id,
       govuk_signin_journey_id,
        }

       const result = await db.insertIntoStageLayerKeyValues("",insertedKey );

      expect(result).toEqual({
      user: { 
    user_id: "127.0.0.1", 
    govuk_signin_journey_id: "91d4f41f-ccc4-4330-9241-20d3d2fba5bc"},
    });
  });
});
