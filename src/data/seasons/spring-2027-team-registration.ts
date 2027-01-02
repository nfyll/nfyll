/**
 * Spring 2027 team registration — the facts and the words for /team-registration-2027.
 *
 * Published 2026-11-25 (pull request 23). The page is linked from the Spring 2027 page
 * (`src/pages/spring-2027.astro`), carries no `noindex` (the layout `src/layouts/Base.astro`
 * sets none) and shows no draft ribbon. Its hero and closing card link to the registration
 * app (`REGISTRATION_APP_URL`); the app itself says whether registration is open.
 *
 * Every word the page shows comes from this file, so the league president's edits are
 * made here and nowhere else:
 *   - APPROVED: three sentences approved by the league president. Copied character for
 *     character; do not edit them without a new approval.
 *   - PROPOSED: every other sentence, heading and label on the page. Each one is open
 *     for the league president to approve or change.
 *   - PROPOSED_OTHER_PAGES: the team-registration notices on the home page and the clubs
 *     page, and the divisions section on the Spring 2027 page (added 2026-12-10); the
 *     "What We Offer in Spring 2027" section on the home page (added 2026-12-12). Also open
 *     for his approval.
 *
 * Facts (dates, divisions, fees) are the league president's decisions as encoded in the
 * league platform repository at commit 2cf136e: `packages/db/src/spring-2027.ts`
 * (season dates and the sixteen offerings) and `docs/DECISIONS.md`.
 */

import { formatSeasonDate } from './spring-2027';

/** The production registration app (nfyll/platform `docs/DOMAIN-MOVE.md`: its address from 2026-12-17). */
export const REGISTRATION_APP_URL = 'https://register.northfloridalacrosse.com/';

/* ------------------------------------------------------------------ */
/* Dates (date-only ISO strings, league dates in America/New_York)     */
/* ------------------------------------------------------------------ */

export const TEAM_REGISTRATION_DATES = {
  registrationOpens: '2027-02-06', // Saturday
  registrationCloses: '2027-02-20', // Saturday
  divisionsConfirmedBy: '2027-02-21', // Sunday, the day after registration closes (owner, Q780, 2027-01-01)
  practicesWeekOf: '2027-02-22', // the suggested practice start (clubs set their own schedules)
  rostersDueBy: '2027-02-26', // Friday: a team's roster is due to be scheduled (owner, Q819 and Q842, 2027-01-01)
  scheduleOutBy: '2027-02-28', // Sunday (owner moved it from Friday 2027-02-26, Q818 and Q842, 2027-01-01)
  openingDay: '2027-03-06', // Saturday, the first game
  jamboree: '2027-05-08', // Saturday, the last game day
} as const;

const D = TEAM_REGISTRATION_DATES;
/** "Monday, January 4" */
const long = (iso: string) => formatSeasonDate(iso);
/** "Monday, January 4, 2027" */
const longWithYear = (iso: string) =>
  formatSeasonDate(iso, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
/** "January 4" */
const monthDay = (iso: string) => formatSeasonDate(iso, { month: 'long', day: 'numeric' });

/* ------------------------------------------------------------------ */
/* Divisions and team fees                                             */
/* ------------------------------------------------------------------ */

export type Players = 'Boys' | 'Girls' | 'Co-ed';

export interface Division {
  ageGroup: string;
  grades: string;
  players: Players;
  format: string;
  /** Fee per team, in whole US dollars. */
  feeDollars: number;
  /**
   * Layout only, not a kind of division: true gives the division a card of its own on the home
   * page (src/components/OfferingsOverview.astro: the age group, the format and the grades); every
   * other Recreational division is shown on a shared card (Girls, Co-ed, Boys 7v7, Boys Sixes).
   * Since 2027-01-02 (owner, Q872) the site no longer tells divisions apart as standard and new:
   * every division needs at least 4 teams to go ahead.
   */
  ownCard: boolean;
}

/** A Competitive division (Q843). Each is a row of the Boys or Girls table and a chip on the home page. */
export type CompetitiveDivision = Omit<Division, 'ownCard'>;

/**
 * The Recreational divisions: the Spring 2027 offerings from the platform's
 * `SPRING_2027_OFFERINGS`, in age order 6U to 14U, and within an age group Boys, then Girls, then
 * Co-ed. Platform rules set `boys` / `girls` / `coed` is shown as Boys / Girls / Co-ed. Since
 * 2027-01-02 (owner, Q876) the pages show them in one Recreational table, in this order.
 *
 * Since 2027-01-01 (owner, Q843) Boys 8U 7v7 is no longer in this list: it is offered only as a
 * Competitive division (COMPETITIVE_DIVISIONS). Since 2027-01-02 (owner, Q855 and Q857) Boys 8U
 * Sixes is no longer offered at all. The other fourteen rows and their fees are unchanged.
 */
export const DIVISIONS: readonly Division[] = [
  { ageGroup: '6U', grades: 'Pre-K & K', players: 'Co-ed', format: '4v4', feeDollars: 995, ownCard: false },

  { ageGroup: '8U', grades: '1st & 2nd', players: 'Boys', format: '4v4', feeDollars: 995, ownCard: true },
  { ageGroup: '8U', grades: '1st & 2nd', players: 'Girls', format: '4v4', feeDollars: 995, ownCard: false },

  { ageGroup: '10U', grades: '3rd & 4th', players: 'Boys', format: '7v7', feeDollars: 1150, ownCard: true },
  { ageGroup: '10U', grades: '3rd & 4th', players: 'Boys', format: 'Sixes', feeDollars: 1150, ownCard: false },
  { ageGroup: '10U', grades: '3rd & 4th', players: 'Girls', format: '8v8', feeDollars: 1150, ownCard: false },

  { ageGroup: '12U', grades: '5th & 6th', players: 'Boys', format: '10v10', feeDollars: 1450, ownCard: true },
  { ageGroup: '12U', grades: '5th & 6th', players: 'Boys', format: '7v7', feeDollars: 1450, ownCard: false },
  { ageGroup: '12U', grades: '5th & 6th', players: 'Boys', format: 'Sixes', feeDollars: 1450, ownCard: false },
  { ageGroup: '12U', grades: '5th & 6th', players: 'Girls', format: '12v12', feeDollars: 1450, ownCard: false },

  { ageGroup: '14U', grades: '7th & 8th', players: 'Boys', format: '10v10', feeDollars: 1450, ownCard: true },
  { ageGroup: '14U', grades: '7th & 8th', players: 'Boys', format: '7v7', feeDollars: 1450, ownCard: false },
  { ageGroup: '14U', grades: '7th & 8th', players: 'Boys', format: 'Sixes', feeDollars: 1450, ownCard: false },
  { ageGroup: '14U', grades: '7th & 8th', players: 'Girls', format: '12v12', feeDollars: 1450, ownCard: false },
];

/**
 * The Competitive divisions, in the order the owner approved them (Q843, 2027-01-01): Boys rows
 * 8U, 10U, 12U, 14U, then Girls rows 8U, 10U, 12U, 14U. Since 2027-01-02 (owner, Q872) the pages
 * show them in two tables, under the headings "Boys" and "Girls"; the home page shows them as the
 * eight chips of one card (Q874), in this order. Fee = the Recreational price of the same
 * format + $50 a game for 9 games (Q824, Q829, Q831): $1,150 + $450 and $1,450 + $450. Changed
 * 2027-01-02 by the owner: 8U Girls 8v8 $1,600 added (Q857), and 10U Girls is 12v12 $1,900, no
 * longer 8v8 $1,600 (Q858, Q861). Grades are those of the Recreational rows of the same age group.
 */
export const COMPETITIVE_DIVISIONS: readonly CompetitiveDivision[] = [
  { ageGroup: '8U', grades: '1st & 2nd', players: 'Boys', format: '7v7', feeDollars: 1725 },
  { ageGroup: '10U', grades: '3rd & 4th', players: 'Boys', format: '10v10', feeDollars: 2175 },
  { ageGroup: '12U', grades: '5th & 6th', players: 'Boys', format: '10v10', feeDollars: 2175 },
  { ageGroup: '14U', grades: '7th & 8th', players: 'Boys', format: '10v10', feeDollars: 2175 },
  { ageGroup: '8U', grades: '1st & 2nd', players: 'Girls', format: '8v8', feeDollars: 1725 },
  { ageGroup: '10U', grades: '3rd & 4th', players: 'Girls', format: '12v12', feeDollars: 2175 },
  { ageGroup: '12U', grades: '5th & 6th', players: 'Girls', format: '12v12', feeDollars: 2175 },
  { ageGroup: '14U', grades: '7th & 8th', players: 'Girls', format: '12v12', feeDollars: 2175 },
];

/** "$1,150" */
export const formatFee = (dollars: number) => `$${dollars.toLocaleString('en-US')}`;

/* ------------------------------------------------------------------ */
/* APPROVED wording — copied exactly; do not edit without a new approval */
/* ------------------------------------------------------------------ */

/**
 * Source: league platform `packages/db/src/wording.ts` (commit 2cf136e), approved by the
 * league president on nfyll/infra#25, comment 7089186375.
 */
export const APPROVED = {
  /**
   * Platform `NEW_PROGRAM_NOTE`. Approved 2026-11-22; this form ("clubs" in place of
   * "programs") approved by the league president 2026-12-11.
   */
  newProgramNote:
    'All new clubs are subject to board review and approval. If a new club is not approved, its payment is refunded in full.',
  /**
   * Platform `CERTIFICATION_AT_REGISTRATION`. Approved 2026-11-22; this form ("this club" in
   * place of "this program") approved by the league president 2026-12-11.
   */
  certification:
    'I certify that every coach and every player in this club will hold a current USA Lacrosse membership before taking part in any league event, and through the end of the season.',
  /**
   * Platform `WITHDRAWAL_REFUND_NOTE`. Approved 2026-11-24. Replaces the two PROPOSED withdrawal
   * sentences that spoke of the first game.
   */
  withdrawalRefundNote:
    'Before the game schedule is released, a team that withdraws gets back everything it paid. After the schedule is released, the refund may be reduced. The league sets the amount: for example, when a game cannot be rescheduled, its referees must still be paid.',
  /**
   * The two division tiers: headings and the line under each. Headings approved by the owner
   * 2027-01-01 (Q843). Shown in the divisions sections of /team-registration-2027 (with fees) and
   * /spring-2027 (without them), and in "What We Offer in Spring 2027" on the home page (Q874).
   * Each line says what happens when a division has fewer than 4 teams; together they replace the
   * platform's `MIN_TEAMS_NOTE`, which the site no longer shows (owner, Q872, Q876, 2027-01-02).
   * The Competitive line approved by the owner 2027-01-02 (Q875, replacing Q870): "TRAVEL TEAMS
   * WELCOME." is in capitals in the text itself, shown in bold (competitiveTextBold) wherever the
   * line is shown. The Recreational line approved by the owner 2027-01-02 (Q876).
   */
  recreationalHeading: 'Recreational',
  recreationalText:
    'Balanced teams, as the league plays today. Scores and standings are not published. Each Recreational division needs at least 4 teams. If a Recreational division has fewer than 4 teams, its teams can move to another Recreational division or get a full refund.',
  competitiveHeading: 'Competitive',
  competitiveText:
    'For teams of A-level competitive players, not balanced teams. TRAVEL TEAMS WELCOME. The score is kept, the league tracks standings, and the season ends in a championship on May 8. Each Competitive division needs at least 4 teams. A Competitive division with fewer than 4 teams does not go ahead, and its teams get a full refund.',
  /** The part of competitiveText shown in bold (Q870). */
  competitiveTextBold: 'TRAVEL TEAMS WELCOME.',
} as const;

/* ------------------------------------------------------------------ */
/* PROPOSED wording — open for the league president to approve or change */
/* Listed in the order they appear on the page.                        */
/* ------------------------------------------------------------------ */

export const PROPOSED = {
  // Browser tab and search description
  pageTitle: 'Spring 2027 team registration',
  metaDescription: `How clubs register their teams for the North Florida Lacrosse League Spring 2027 season. Team registration opens ${longWithYear(D.registrationOpens)}.`,

  // Hero
  heroEyebrow: 'Spring 2027 · Team Registration',
  heroHeading: 'Team Registration for Spring 2027',
  heroWhoRegisters: 'Each club registers its teams with the league.',
  heroFamilies: 'Families register their players through their club.',
  /** The notice shown beside the registration button. Not a link. */
  opensNotice: `Team registration opens ${longWithYear(D.registrationOpens)}.`,
  /** The registration button in the hero and the closing card; links to REGISTRATION_APP_URL. */
  registerLink: 'Register Your Teams →',
  heroFindClubLink: 'Families: Find Your Club →',
  heroDivisionsLink: 'See Divisions and Fees →',

  // At a glance
  glanceHeading: 'At a Glance',
  glanceOpensLabel: 'Registration Opens',
  glanceOpensText: 'Clubs register their teams online.',
  glanceClosesLabel: 'Registration Closes',
  glanceClosesText: 'The last day to register a team.',
  // The two lines below are APPROVED by the owner 2027-01-02 (Q877).
  glanceDivisionsConfirmedLabel: 'Divisions Confirmed',
  glanceDivisionsConfirmedText: 'The league confirms which divisions go ahead.',
  glanceOpeningDayLabel: 'Opening Day',
  glanceOpeningDayText: 'First games of the season.',

  // Key dates
  datesHeading: 'Key Dates',
  dateOpens: 'Team registration opens',
  dateCloses: 'Team registration closes',
  // APPROVED by the owner 2027-01-02 (Q877).
  dateDivisionsConfirmed: 'The league confirms divisions',
  datePractices: 'Suggested practice start',
  datePracticesMeta: long(D.practicesWeekOf),
  // The two rows below are APPROVED by the owner 2027-01-01 (Q842):
  // "Team rosters due" / "By Friday, February 26" and "Game schedule out" / "By Sunday, February 28".
  dateRosters: 'Team rosters due',
  dateRostersMeta: `By ${long(D.rostersDueBy)}`,
  dateSchedule: 'Game schedule out',
  dateScheduleMeta: `By ${long(D.scheduleOutBy)}`,
  dateOpeningDay: 'Opening day',
  dateJamboree: 'Jamboree',

  // Divisions and fees
  divisionsHeading: 'Divisions and Team Fees',
  divisionsLede: 'Fees are per team. Pick a division for each team you register.',
  colAgeGroup: 'Age Group',
  colGrades: 'Grades',
  colPlayers: 'Boys / Girls / Co-ed',
  colFormat: 'Format',
  colFee: 'Team Fee',

  // Playing rules
  rulesHeading: 'Before You Pick a Division',
  rulesGoalies: 'Every team in every division plays with a goalie.',
  rulesGirlsOnBoys:
    "Girls may play on any Boys team. They wear the boys' protective equipment, except the athletic cup.",
  rulesBoysOnGirls: 'Boys may not play on a Girls team.',
  rulesField: 'Girls 12v12 and Boys 10v10 are played on one unified full field.',

  // How registration works
  howHeading: 'How Team Registration Works',
  stepProgramHeading: 'Choose Your Club',
  stepProgramText:
    'Pick your club from the list. A club that is not yet a league member chooses "Create a New Club."',
  stepTeamsHeading: 'Enter Each Team',
  stepTeamsText: 'For each team, you enter:',
  stepCertifyHeading: 'Certify USA Lacrosse Membership',
  stepCertifyText: "Before paying, the club's leader will be asked to certify:",
  stepPayHeading: 'Pay Online',
  stepPayText: 'Pay online by card or bank account when you register each team.',
  stepPayRegistered: 'A team is registered once payment is confirmed.',
  // PROPOSED, from the league president's words (2026-11-24): "Teams must be paid in order to be included in game schedule and confirmation of divisions".
  stepPayIncluded: 'Teams must be paid to be included in the confirmation of divisions and in the game schedule.',

  // Withdrawing
  withdrawHeading: 'Withdrawing a Team',

  // Closing card
  closingHeading: `Team Registration: ${monthDay(D.registrationOpens)} – ${monthDay(D.registrationCloses)}`,
  closingText: 'Team registration is online.',
  closingContact: 'Questions about team registration?',
  closingContactLink: 'Contact the league',
} as const;

/* ------------------------------------------------------------------ */
/* PROPOSED wording on other pages — the home page and the clubs page   */
/* ------------------------------------------------------------------ */

/**
 * Added 2026-12-10 from the league president's decisions of that morning: the home page
 * leads with team registration, and the clubs page carries a short note for club leaders.
 * New copy says "club" and "clubs" (his words: "Member Clubs and Clubs is actually clearer
 * wording"). Every date comes from TEAM_REGISTRATION_DATES. Each line is open for him to
 * approve or change.
 */
export const PROPOSED_OTHER_PAGES = {
  // Home page (src/pages/index.astro): the hero button and the banner beneath the hero
  homeHeroButton: 'Spring 2027 Team Registration →',
  homeBannerEyebrow: 'Spring 2027',
  homeBannerHeading: `Team Registration: ${monthDay(D.registrationOpens)} – ${monthDay(D.registrationCloses)}`,
  homeBannerText: `Each club registers its teams with the league. Team registration runs ${longWithYear(D.registrationOpens)} through ${longWithYear(D.registrationCloses)}.`,
  homeBannerFamilies: 'Families register their players through their club.',
  homeBannerButton: 'Team Registration Details →',
  /** The smaller link to /spring-2027 kept in the banner. */
  homeSeasonDatesLink: 'See the 2027 Season Dates →',

  // Clubs page (src/pages/clubs.astro): the note for club leaders, after the families card
  clubsLeadersHeading: 'For Club Leaders',
  clubsLeadersText: `Each club registers its teams with the league. Team registration runs ${longWithYear(D.registrationOpens)} through ${longWithYear(D.registrationCloses)}.`,
  clubsLeadersNewClub: 'A club that is not yet a league member can apply through team registration.',
  clubsLeadersLink: 'Team Registration Details →',

  // Added 2026-12-12, from the league president's words of that day: "programs offered is not
  // clear. Standard programming is visible but references to the new formats are hidden in the
  // fine text. Need to correct that". Home page (src/pages/index.astro): a section directly after
  // the banner beneath the hero, shown once the season is announced. Its blocks and cards come
  // from src/components/OfferingsOverview.astro; every division, grade and format in them is read
  // from COMPETITIVE_DIVISIONS and DIVISIONS. Since 2027-01-02 (owner, Q874, Q878): the
  // Competitive block first (heading, APPROVED.competitiveText, one card of eight chips), then the
  // Recreational block (heading, APPROVED.recreationalText, the cards below).
  homeOffersHeading: 'What We Offer in Spring 2027',
  homeOffersLede: 'Every division below is available during team registration.',
  offersGirlsTitle: 'Girls Divisions',
  offersCoedTitle: '6U Co-ed',
  offersBoys7v7Title: 'Boys 7v7',
  offersBoysSixesTitle: 'Boys Sixes',
  /** Links to the divisions on /spring-2027 (added 2026-12-10; moved from the banner 2026-12-12). */
  homeNewDivisionsLink: 'See All Divisions →',
  // The second link in the section is seasonDivisionsFeesLink, below.

  // Added 2026-12-10, from the league president's pop-up answer "Claude adds the full table".
  // Spring 2027 page (src/pages/spring-2027.astro): the divisions section after "Age Groups"
  // and before "How to Sign Up". Since 2027-01-02 (owner, Q872, Q873, Q876): the Competitive
  // heading, its line and two tables (Boys, Girls), then the Recreational heading, its line and one
  // table, all without fees; /team-registration-2027 shows the same tables with fees.
  seasonDivisionsHeading: 'Spring 2027 Divisions',
  /** The small headings over the two Competitive tables (owner, Q872, 2027-01-02). */
  competitiveBoysHeading: 'Boys',
  competitiveGirlsHeading: 'Girls',
  /** Links to the divisions and fees on /team-registration-2027. */
  seasonDivisionsFeesLink: 'Team Fees and Registration →',
} as const;

/** What a club enters for each team (PROPOSED wording; the list itself is decided). */
export const TEAM_FIELDS: readonly string[] = [
  'Team name',
  'Division',
  'Expected number of players',
  'Any game days the team cannot play',
];
