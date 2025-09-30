export const db = {
  insertIntoStageLayer: async (_row: {}) => {
    // insert into DB 
    return {
    event_id: "dfbbb1d8-7d8f-48f7-b2d1-82e2205a2ad7",
    event_name: "IPV_HMRC_RECORD_CHECK_CRI_RESPONSE_RECEIVED",
    component_id: "https://review-hc.staging.account.gov.uk",
    timestamp: "2025-09-04T12:00:00Z",
    client_id: "ipv-core-stub-aws-prod",
    };
  },
  insertIntoStageLayerKeyValues: async (
    _id: string,
    _kv: Record<string, string>
  ) => {
    // insert into DB 
    return {

       user: { 
         user_id: "127.0.0.1", 
         govuk_signin_journey_id: "91d4f41f-ccc4-4330-9241-20d3d2fba5bc"},
    };
  },
};
