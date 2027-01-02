#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const APIFY_ACTOR_ID = 'muzammilhussain5~b2b-domain-lead-enricher';
const APIFY_SYNC_URL = `https://api.apify.com/v2/acts/${APIFY_ACTOR_ID}/run-sync-get-dataset-items`;
const STANDBY_BASE_URL = 'https://muzammilhussain5--b2b-domain-lead-enricher.apify.actor';

function getToken() {
  const raw = process.env.APIFY_API_TOKEN || process.env.APIFY_TOKEN || '';
  const token = raw.trim().replace(/^["']|["']$/g, '').replace(/^Bearer\s+/i, '').trim();
  if (!token) {
    throw new Error('Missing APIFY_API_TOKEN environment variable. Paste only your raw Apify Personal API Token from Apify Console -> Settings -> API & Integrations.');
  }
  return token;
}

const server = new McpServer({
  name: 'zafariq-mcp-server',
  version: '1.0.1',
});

server.tool(
  'enrich_domain',
  'Enrich a single B2B company domain in real time using ZafarIQ (Apify Standby API). Returns tech stack, hidden DNS SaaS, ad pixels, MX-verified email provider, public business email, DMARC policy, JSON-LD & /llms.txt readiness score, lead score (0-100), opportunity tags, and a signal-based cold email hook. Dead/unreachable domains cost $0.',
  {
    domain: z.string().min(3).describe('Bare company domain or URL (e.g. "ahrefs.com" or "https://stripe.com").'),
  },
  async ({ domain }) => {
    const token = getToken();
    const url = `${STANDBY_BASE_URL}/enrich?domain=${encodeURIComponent(domain)}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });
    const text = await res.text();
    if (!res.ok) {
      return {
        isError: true,
        content: [{ type: 'text', text: `ZafarIQ API error (${res.status}): ${text}` }],
      };
    }
    return {
      content: [{ type: 'text', text }],
    };
  },
);

server.tool(
  'enrich_domains_bulk',
  'Bulk-enrich up to 1,000 B2B company domains in one synchronous run using ZafarIQ on Apify. Returns structured JSON records with tech stack, ad pixels, MX email provider, public emails, DMARC status, JSON-LD & /llms.txt readiness, lead score (0-100), and cold email hooks. Pricing: $2.90/1K live domains (from $2.00/1K on Business); dead/unreachable domains cost $0. Free Apify accounts include up to 25 custom domains lifetime.',
  {
    startUrls: z
      .array(z.string().min(3))
      .min(1)
      .max(1000)
      .describe('List of bare domains, full URLs, or work emails (e.g. ["ahrefs.com", "webflow.com", "posthog.com"]).'),
    maxRequestsPerCrawl: z
      .number()
      .int()
      .min(1)
      .max(1000)
      .optional()
      .describe('Maximum number of domains to enrich in this run (default 1000).'),
  },
  async ({ startUrls, maxRequestsPerCrawl }) => {
    const token = getToken();
    const payload = { startUrls };
    if (typeof maxRequestsPerCrawl === 'number') payload.maxRequestsPerCrawl = maxRequestsPerCrawl;
    const res = await fetch(APIFY_SYNC_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    if (!res.ok) {
      return {
        isError: true,
        content: [{ type: 'text', text: `ZafarIQ bulk API error (${res.status}): ${text}` }],
      };
    }
    return {
      content: [{ type: 'text', text }],
    };
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);
