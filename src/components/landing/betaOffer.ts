export const JOURNAL_PREMIUM_MONTHS = 1;
export const JOURNAL_REWARD_REQUIRES_BETA_COMPLETION = true;
export const JOURNAL_REWARD = `Finish beta testing and unlock ${JOURNAL_PREMIUM_MONTHS} month of Premium access to the My Headache Experience Journal App, free.`;

// The beta has no fixed cohort start date: applications are accepted and reviewed continuously.
export const COHORT_IS_CONTINUOUS = true;
export const COHORT_OPENING_BADGE = "Applications open now";
export const COHORT_OPENING_NOTE =
  "Applications are open on a continuous basis — there is no fixed start date. Each application is reviewed as it arrives.";

// The beta is capped at 70 participants; there is no waitlist.
export const BETA_PARTICIPANT_LIMIT = 70;

export const PREVIEW_EMAIL_LINK = `mailto:?subject=${encodeURIComponent("A free 12-week headache self-management program")}&body=${encodeURIComponent("Take a look when you feel ready:\n\nProgram preview: https://recoverfromheadachereclaimyourlife.org/\nApplication: https://recoverfromheadachereclaimyourlife.org/apply\n\nFree beta participation. About 20 minutes a day for 12 weeks. For people with a confirmed medical diagnosis; complements your medical care.")}`;