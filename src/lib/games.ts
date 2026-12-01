/**
 * Game registry: typed JSON data (src/data/*.json) merged with per-page
 * editorial content (intros, redemption steps, FAQs, SEO metadata).
 *
 * Adding a code = edit the JSON only. Changing steps/FAQ/intro = edit here.
 * scripts/validate-data.mjs guards the JSON; the asserts below guard this
 * registry (they run at build time and fail the build if violated).
 */
import type { Callout, FaqItem, GameData } from './types';
import animeEyesData from '../data/anime-eyes.json';
import aotrData from '../data/aotr.json';
import stealABalutData from '../data/steal-a-balut.json';
import { formatDate, formatMonthYear } from './format';

/** Editorial content that never belongs in the data JSON. */
export interface GameEditorial {
  /** Full canonical path, e.g. '/', '/codes-for-aotr/'. */
  path: string;
  /** Short label for the site nav. */
  navLabel: string;
  /** Hero intro paragraph (plain text). */
  intro: string;
  seoTitle: string;
  seoDescription: string;
  /** How-to-redeem steps (plain text, numbered when rendered). */
  redeemSteps: string[];
  /** Requirement/prerequisite callout shown next to the steps, if any. */
  redeemNote?: Callout;
  faqs: FaqItem[];
  /** Ids of the two related games shown at the bottom of the page. */
  relatedIds: string[];
  /** Extra honesty note about the sources, shown under the source list. */
  sourceNote?: string;
}

export interface GameRecord extends GameData, GameEditorial {}

const animeEyes: GameRecord = {
  ...(animeEyesData as unknown as GameData),
  path: '/',
  navLabel: 'Anime Eyes',
  intro:
    'Find codes for kyubi coins, eggs and boosts.',
  seoTitle: `+1 Anime Eyes Codes (${formatMonthYear(animeEyesData.lastChecked)}) | rbxeyes`,
  seoDescription:
    'Find reported +1 Anime Eyes Roblox codes for kyubi coins, eggs and boosts. Copy exact codes and see source dates and redemption steps.',
  redeemSteps: [
    'Open Roblox and launch +1 Anime Eyes (use the game link here and check the title matches before redeeming).',
    'Once in-game, click the blue Codes button in the top-right corner of the screen.',
    'Paste a code exactly as shown in the code list into the “Enter code” field.',
    'Click Redeem. If the code is still live and your account is eligible, the reward is granted immediately.',
  ],
  redeemNote: {
    title: 'Conflicting requirement: first Rebirth',
    body:
      'Pro Game Guides says you must reach your first Rebirth before codes can be redeemed in +1 Anime Eyes; MobileMatters does not mention any requirement. The sources disagree, so we report both claims without picking a side — if the Codes button or a redemption fails on a fresh account, reach your first Rebirth and try again.',
    caution: true,
  },
  faqs: [
    {
      q: 'Are these +1 Anime Eyes codes tested in-game?',
      a: 'No. “Reported active” means at least two cited guides listed the code as working on the source-read date shown above. We compare guides and record their disagreements.',
    },
    {
      q: 'Do +1 Anime Eyes codes need exact capitalization?',
      a: 'Our sources print these codes in capitals and we show them exactly as printed. We cannot verify whether redemption is case-sensitive, so paste each code exactly as shown — including digits like the “2” in UPDATE2.',
    },
    {
      q: 'Why does a code say “Invalid” or “Already redeemed”?',
      a: '“Already redeemed” usually means your account has used that code — most codes are one per account. “Invalid” or “Expired” typically means the code ended after our sources were last updated. Also check the spelling: one source’s intro mentions “KURAMA”, but its own table and the two other sources all print “KURUMA”, which is the spelling we list.',
    },
    {
      q: 'Why can’t I see the Codes button, or why does redemption fail?',
      a: 'Pro Game Guides says a first Rebirth is required before codes can be redeemed; MobileMatters doesn’t mention that requirement. If redemption fails early on, reach your first Rebirth and try again — we report both claims rather than assert either as certain.',
    },
    {
      q: 'What do UPDATE1 and NEWWORLDS actually give?',
      a: 'The table shows Pro Game Guides’ wording: UPDATE1 is a 2x Chakra boost (10 minutes) and NEWWORLDS is a 2x Trophy boost (10 minutes). MobileMatters — updated later, on 5 November 2026 — lists both rewards only as “rewards”, with no specifics. We use Pro Game Guides’ wording because it is the only source that names the reward at all; both sources and both dates stay on each code so you can judge either way.',
    },
    {
      q: 'When were the sources last read?',
      a: `We last read the guides on ${formatDate(animeEyesData.lastChecked)}. See the Sources section for each publisher’s own update date.`,
    },
  ],
  relatedIds: ['aotr', 'steal-a-balut'],
  sourceNote:
    'Note: Pro Game Guides’ article body oddly references a future date (“November 21”). We treat that as an editorial slip on their side and do not use it as evidence for anything — including future checks. Their intro also mentions a “KURAMA” code, but their own table and both other sources print “KURUMA”, so only KURUMA is seeded.',
};

const aotr: GameRecord = {
  ...(aotrData as unknown as GameData),
  path: '/codes-for-aotr/',
  navLabel: 'AOTR',
  intro:
    'Find codes for Spins, Potions and Gems. Check cutoff dates and level requirements before redeeming.',
  seoTitle: `AOTR Codes (${formatMonthYear(aotrData.lastChecked)}) | rbxeyes`,
  seoDescription:
    'Look up Attack on Titan Revolution (AOTR) codes for Spins, Potions and Gems, with source-reported expiry dates and redemption requirements.',
  redeemSteps: [
    'Open Roblox and launch Attack on Titan Revolution (use the game link here and check the title and creator match before redeeming).',
    'Select your save slot.',
    'From the main menu — before starting a run — open the Codes entry in the bottom-right corner.',
    'Paste a code exactly as printed above and confirm with Redeem. The reward is added to that save slot.',
  ],
  redeemNote: {
    title: 'Some codes have requirements',
    body:
      'GamesRadar reports that UPDATE5 requires Prestige 1, and that WZINS and TERRA70K require level 25. If one of those codes rejects you, the requirement is the first thing to check.',
  },
  faqs: [
    {
      q: 'Are these Attack on Titan Revolution codes tested in-game?',
      a: 'No. We compare GamesRadar and Destructoid and record their disagreements. The read date above tells you when we reviewed those sources.',
    },
    {
      q: 'Are AOTR codes case-sensitive?',
      a: 'The sources disagree: GamesRadar says AOTR codes are not case-sensitive, while Destructoid says capitalization matters. We can’t settle that, so paste each code in the exact case shown in the code list.',
    },
    {
      q: 'What happened to FREECODE11?',
      a: 'Both sources listed it as active at our last read, but GamesRadar reported a 6 November 2026 cutoff without giving a time. See its listing for the source and status.',
    },
    {
      q: 'Which Halloween spelling is right — HALLOWEEN2026 or HALLOWEN2026?',
      a: 'GamesRadar prints HALLOWEEN2026 and reported a cutoff around 10 November 2026 for that spelling. Destructoid prints HALLOWEN2026. The correct spelling and the cutoff for the latter remain unconfirmed.',
    },
    {
      q: 'Why does a code fail even though it’s listed as active?',
      a: 'Codes can expire between source reads. See each listing for any source-reported expiry. Some also have eligibility requirements: UPDATE5 needs Prestige 1, and WZINS and TERRA70K need level 25, per GamesRadar. Beyond that, “already redeemed” means the account used it — codes are generally one per account.',
    },
    {
      q: 'When were the sources last read?',
      a: `We last read the guides on ${formatDate(aotrData.lastChecked)}. See the Sources section for each publisher’s own update date.`,
    },
  ],
  relatedIds: ['anime-eyes', 'steal-a-balut'],
  sourceNote:
    'Game link: we opened the Roblox page at roblox.com/games/13379208636 on 7 November 2026 and its title read “Attack on Titan Revolution”, creator “AoTR [PI]” (also confirmed via Rolimons’ mirror of the same place ID). That is the extent of the verification — the title and creator match, nothing more.',
};

const stealABalut: GameRecord = {
  ...(stealABalutData as unknown as GameData),
  path: '/steal-a-balut-codes/',
  navLabel: 'Steal a Balut',
  intro:
    'Find codes for Speed and Cash to redeem in the in-game Shop.',
  seoTitle: `Steal a Balut Codes (${formatMonthYear(stealABalutData.lastChecked)}) | rbxeyes`,
  seoDescription:
    'Find Steal a Balut Roblox codes for Speed and Cash. Copy exact codes and see source links and steps to redeem them in the Shop.',
  redeemSteps: [
    'Open Roblox and launch Steal a Balut (use the game link here and check the title matches before redeeming).',
    'Tap the Shop button on the left side of the screen.',
    'Scroll to the bottom of the Shop to find the Codes section.',
    'Enter a code in exact capitals and press Redeem.',
  ],
  redeemNote: {
    title: 'No prerequisites reported',
    body:
      'Dexerto lists no group joins, likes or level requirements for these codes.',
  },
  faqs: [
    {
      q: 'Are these Steal a Balut codes tested in-game?',
      a: 'No. We compare reports from GGRecon and Dexerto and keep any reward wording differences in the listing.',
    },
    {
      q: 'Do Steal a Balut codes need exact capitals?',
      a: 'Both sources say to enter the codes in exact capitals, so paste them exactly as printed in the code list. OG, BALUT and RELEASED are all shown in capitals for a reason.',
    },
    {
      q: 'Why did my code fail?',
      a: 'If it says “already redeemed”, your account used it — codes are generally one per account. If it says invalid or expired, check the exact spelling and consult the latest source listing. Dexerto lists no other prerequisites for this game.',
    },
    {
      q: 'When were the sources last read?',
      a: `We last read the guides on ${formatDate(stealABalutData.lastChecked)}. See the Sources section for their publication and update dates.`,
    },
  ],
  relatedIds: ['anime-eyes', 'aotr'],
  sourceNote:
    'Game link: we opened the Roblox page at roblox.com/games/90773083590844 on 7 November 2026 and its title read “Steal A Balut”, created by a Roblox group of the same name, and its description matches the codes we track (OG, BALUT, RELEASED). Verified to that extent only.',
};

export const GAMES: GameRecord[] = [animeEyes, aotr, stealABalut];

/* ------------------------------------------------------------------ */
/* Registry integrity — runs at build; a violation fails the build.   */
/* ------------------------------------------------------------------ */
{
  const ids = new Set<string>();
  const paths = new Set<string>();
  for (const game of GAMES) {
    if (ids.has(game.id)) throw new Error(`Duplicate game id: ${game.id}`);
    if (paths.has(game.path)) throw new Error(`Duplicate game path: ${game.path}`);
    ids.add(game.id);
    paths.add(game.path);
    if (game.codes.length === 0) throw new Error(`Game ${game.id} has no codes`);
    for (const relatedId of game.relatedIds) {
      if (!ids.has(relatedId) && !GAMES.some((g) => g.id === relatedId)) {
        throw new Error(`Game ${game.id} references unknown related game ${relatedId}`);
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

export function getGame(id: string): GameRecord {
  const game = GAMES.find((g) => g.id === id);
  if (!game) throw new Error(`Unknown game: ${id}`);
  return game;
}

export function getRelatedGames(game: GameRecord): GameRecord[] {
  return game.relatedIds
    .map((id) => GAMES.find((g) => g.id === id))
    .filter((g): g is GameRecord => Boolean(g));
}

export const SITE_LAST_READ = GAMES.map((game) => game.lastChecked).sort().at(-1)!;
