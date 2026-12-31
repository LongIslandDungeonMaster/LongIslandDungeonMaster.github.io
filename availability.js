/* ============================================================
   LIDM — Booking availability: ONE source of truth.
   Flip a value here and BOTH the homepage and /links update.
     takingNewCampaignClients  -> group DM sessions / campaign roster
     takingSoloSessions        -> one-on-one (personal) DM advice
     openCampaigns             -> single campaigns with seats open, even while
                                  the general roster above is full
   ============================================================ */
window.LIDM_AVAILABILITY = {
  takingNewCampaignClients: false,   // groups: currently FULL (waitlist)
  takingSoloSessions: true,          // solo 1-on-1: OPEN for booking
  openCampaigns: {
    forgottenRealms: false,          // Forgotten Realms (homepage #forgotten-realms)
    darkSun: true,                   // Dark Sun (homepage #dark-sun)
    bladesInTheDark: true            // Blades in the Dark (homepage #blades)
  }
};
