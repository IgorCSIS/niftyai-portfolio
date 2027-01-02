import type { APIRoute } from "astro";
import { brand } from "../data/brand.mjs";

const body = `# ${brand.name} (Igor Lima)
# ${brand.url}/
#
# Search engines and AI search are welcome to read this site, quote it
# briefly and link to it. The design, artwork and writing belong to
# Igor Lima, all rights reserved, except where credited to someone else.
# Do not copy or republish them, or use them to train AI models.

# Search and AI answers: yes. AI training: no.
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

# Crawlers that collect pages to train AI models.
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: CCBot
User-agent: Applebot-Extended
User-agent: meta-externalagent
User-agent: Amazonbot
User-agent: Bytespider
Disallow: /

Sitemap: ${brand.url}/sitemap-index.xml
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
