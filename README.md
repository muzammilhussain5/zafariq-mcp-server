# ZafarIQ MCP Server

[![ZafarIQ B2B Domain & DMARC Enricher MCP server – quality and maintenance score on Glama](https://glama.ai/mcp/servers/muzammilhussain5/zafariq-mcp-server/badges/score.svg)](https://glama.ai/mcp/servers/muzammilhussain5/zafariq-mcp-server)

Model Context Protocol (MCP) server for **[ZafarIQ B2B Domain & Email Enricher](https://apify.com/muzammilhussain5/b2b-domain-lead-enricher)** on Apify.

Give Claude, Cursor, VS Code, or any MCP-compatible AI agent real-time and bulk B2B domain intelligence:

- **Tech stack & hidden DNS SaaS** (Shopify, Webflow, HubSpot, Salesforce, Klaviyo, Stripe, Intercom)
- **Active ad pixels** (Google Ads, Meta, LinkedIn Insight, TikTok, X, GA4, GTM, Clarity)
- **MX-verified email provider & public business emails** (Google Workspace, Microsoft 365, Proofpoint, Mimecast, Zoho)
- **DMARC policy status** (`Strict (reject)`, `Enforced (quarantine)`, `Monitor Only (none)`, or `Missing`)
- **JSON-LD & `/llms.txt` readiness score**, **Lead Score (0–100)**, **opportunity tags**, and **signal-based cold email hooks**

**Pricing:** `$2.90 / 1,000` live domains (from `$2.00 / 1,000` on Apify Business). Dead, parked, or unreachable domains cost **$0**. Free Apify accounts include pre-filled demo domains + up to **25 custom domains lifetime**.

---

## Try Online on Glama

Browse the available tools, review the Glama quality score (Grade **A**), and inspect schemas directly on **[Glama — ZafarIQ B2B Domain & DMARC Enricher](https://glama.ai/mcp/servers/muzammilhussain5/zafariq-mcp-server)**, or test tool calls interactively in your browser using the **[Glama MCP Inspector](https://glama.ai/mcp/inspector)**.

[![ZafarIQ B2B Domain & DMARC Enricher MCP server – quality and maintenance score on Glama](https://glama.ai/mcp/servers/muzammilhussain5/zafariq-mcp-server/badges/card.svg)](https://glama.ai/mcp/servers/muzammilhussain5/zafariq-mcp-server)

---

## Tools Provided

| Tool | Description |
|---|---|
| `enrich_domain` | Real-time single-domain enrichment via Apify Standby API (`GET /enrich?domain=...`) |
| `enrich_domains_bulk` | Bulk-enrich up to 1,000 domains synchronously via Apify (`run-sync-get-dataset-items`) |

---

## Setup (Claude Desktop / Cursor / VS Code)

1. Get your **Apify Personal API Token** from **Apify Console → Settings → API & Integrations**.
2. Add this to your MCP config (`claude_desktop_config.json`, `.cursor/mcp.json`, or VS Code MCP settings):

### Local (stdio)
```json
{
  "mcpServers": {
    "zafariq": {
      "command": "node",
      "args": ["/path/to/zafariq-mcp-server/index.js"],
      "env": {
        "APIFY_API_TOKEN": "YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

### Remote HTTP (Apify Hosted MCP — Zero Install)
```json
{
  "mcpServers": {
    "apify-zafariq": {
      "type": "http",
      "url": "https://mcp.apify.com/?actors=muzammilhussain5/b2b-domain-lead-enricher",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

---

## Links

- **Glama Listing & Inspector:** https://glama.ai/mcp/servers/muzammilhussain5/zafariq-mcp-server
- **Apify Actor:** https://apify.com/muzammilhussain5/b2b-domain-lead-enricher
- **n8n Templates & Postman Kit:** https://github.com/muzammilhussain5/zafariq-n8n-b2b-enrichment
- **Live n8n.io Template (#23955):** https://n8n.io/workflows/23955-enrich-and-score-b2b-domains-for-crm-outreach-with-apify-zafariq/
- **2-Min Video Demo:** https://youtu.be/9IdFdMhvbIQ
