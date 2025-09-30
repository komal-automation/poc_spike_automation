export const db = {
  async insertIntoStageLayer(event: any) {
    return event; // for test, just return the event
  },

  async insertIntoStageLayerKeyValues(id: string, user: any) {
    return {
      user: {
        user_id: user.user_id,
        govuk_signin_journey_id: user.govuk_signin_journey_id,
      },
    };
  },
};
