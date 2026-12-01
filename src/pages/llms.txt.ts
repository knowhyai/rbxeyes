import type { APIRoute } from 'astro';
import { SITE_NAME, SITE_URL } from '../consts';
import { GAMES } from '../lib/games';

export const GET: APIRoute = () => new Response(
  [
    `# ${SITE_NAME}`,
    '',
    '> An independent, English-language Roblox redeem-code tracker with sourced rewards, redemption steps and manual source-read dates.',
    '',
    'Codes are reported by published sources. Code tables preserve source disagreements and show reported expiry dates where available. The site does not verify codes in-game.',
    '',
    '## Game guides',
    '',
    ...GAMES.map((game) => `- [${game.title} codes](${SITE_URL}${game.path}): Codes, rewards, redemption instructions and sources.`),
    '',
    '## Editorial and site information',
    '',
    `- [How we check codes](${SITE_URL}/about/): Status definitions and sourcing method.`,
    `- [Privacy policy](${SITE_URL}/privacy/)`,
    `- [Terms of use](${SITE_URL}/terms/)`,
    '',
  ].join('\n'),
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
