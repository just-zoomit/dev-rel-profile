// src/lib/content/blogs/blogs.ts

export interface Blogs {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  url: string;
}

// Latest first; keep working official Zoom Developer Blog links as the authoritative originals.
export const blogs: Blogs[] = [
  {
    "title": "Building Context Flow: A dictation-first approach to context portability",
    "excerpt": "Explore a voice-first workflow for capturing and moving context between applications.",
    "date": "2026-12-11",
    "readTime": "5 min read",
    "tags": [
      "AI",
      "Dictation",
      "Developer Experience"
    ],
    "url": "https://donte-blogs.hashnode.dev/building-context-flow-a-dictation-first-approach-to-context-portability"
  },
  {
    "title": "Reducing time to innovate: Building the Zoom Blueprint CLI",
    "excerpt": "How a CLI and reusable blueprints help developers move from configuration to working applications.",
    "date": "2026-12-02",
    "readTime": "8 min read",
    "tags": [
      "Developer Tools",
      "CLI",
      "Developer Experience"
    ],
    "url": "https://donte-blogs.hashnode.dev/reducing-time-to-innovate-building-the-zoom-blueprint-cli"
  },
  {
    "title": "Introducing support for OAuth 2.1 for Confidential and Public Applications",
    "excerpt": "Explore OAuth 2.1, confidential and public clients, and authentication choices for native and web applications.",
    "date": "2026-11-28",
    "readTime": "6 min read",
    "tags": [
      "OAuth",
      "PKCE",
      "Security"
    ],
    "url": "https://donte-blogs.hashnode.dev/introducing-support-for-oauth-2-1-for-confidential-and-public-applications"
  },
  {
    "title": "Add human approval to an AI workplace agent",
    "excerpt": "Build a workplace agent that turns meeting and chat context into human-reviewed follow-up actions.",
    "date": "2026-11-28",
    "readTime": "16 min read",
    "tags": [
      "AI Agents",
      "MCP",
      "Human-in-the-loop"
    ],
    "url": "https://donte-blogs.hashnode.dev/add-human-approval-to-an-ai-workplace-agent"
  },
  {
    "title": "Zoom Developer Summit Recap: Building Agentic AI Experiences Across Zoom Workplace",
    "excerpt": "A recap of building agentic workflows that connect meeting context, chat, and workplace actions.",
    "date": "2026-11-27",
    "readTime": "4 min read",
    "tags": [
      "AI Agents",
      "Zoom Workplace",
      "Developer Education"
    ],
    "url": "https://donte-blogs.hashnode.dev/zoom-developer-summit-recap-building-agentic-ai-experiences-across-zoom-workplace"
  },
  {
    "title": "Getting Started: Test Zoom Docs MCP with MCP Inspector",
    "excerpt": "Connect and inspect a Zoom Docs MCP server, authenticate, and test available tools.",
    "date": "2026-11-26",
    "readTime": "11 min read",
    "tags": [
      "MCP",
      "OAuth",
      "Troubleshooting"
    ],
    "url": "https://donte-blogs.hashnode.dev/getting-started-test-zoom-docs-mcp-with-mcp-inspector"
  },
  {
    "title": "Use Zoom Canvas as persistent memory across Claude Code sessions",
    "excerpt": "Use a shared Canvas document to preserve project context across coding-agent sessions.",
    "date": "2026-11-26",
    "readTime": "8 min read",
    "tags": [
      "MCP",
      "Claude Code",
      "Context"
    ],
    "url": "https://donte-blogs.hashnode.dev/use-zoom-canvas-as-persistent-memory-across-claude-code-sessions"
  },
  {
    "title": "Connect Claude Code to Zoom Canvas over MCP",
    "excerpt": "Configure authentication, connect Claude Code to Zoom Canvas, and retrieve document context.",
    "date": "2026-11-26",
    "readTime": "3 min read",
    "tags": [
      "Claude Code",
      "MCP",
      "OAuth"
    ],
    "url": "https://donte-blogs.hashnode.dev/connect-claude-code-to-zoom-canvas-over-mcp"
  },
  {
    "title": "Preparing your Meeting SDK app for review",
    "excerpt": "Prepare a Meeting SDK integration for Marketplace review, with practical guidance on requirements and testing.",
    "date": "2026-11-26",
    "readTime": "5 min read",
    "tags": [
      "Meeting SDK",
      "Marketplace",
      "App Review"
    ],
    "url": "https://donte-blogs.hashnode.dev/preparing-your-meeting-sdk-app-for-review"
  },
  {
    "title": "Enable local recording permissions for Zoom Meetings via API",
    "excerpt": "Configure local recording permissions and troubleshoot common setup issues when working with the Zoom API.",
    "date": "2025-08-28",
    "readTime": "3 min read",
    "tags": [
      "REST API",
      "Meetings",
      "Recording"
    ],
    "url": "https://donte-blogs.hashnode.dev/enable-local-recording-permissions-for-zoom-meetings-via-api"
  },
  {
    "title": "Track Zoom Meeting attendance using unique join links",
    "excerpt": "Explore backend-driven attendance tracking for meetings integrated into learning platforms.",
    "date": "2025-08-28",
    "readTime": "4 min read",
    "tags": [
      "REST API",
      "Meetings",
      "Integrations"
    ],
    "url": "https://donte-blogs.hashnode.dev/track-zoom-meeting-attendance-using-unique-join-links"
  },
  {
    "title": "Tracking Zoom Meeting Participants",
    "excerpt": "Understand participant identifiers and privacy considerations when tracking meeting attendance.",
    "date": "2025-08-28",
    "readTime": "8 min read",
    "tags": [
      "REST API",
      "Meetings",
      "Privacy"
    ],
    "url": "https://donte-blogs.hashnode.dev/tracking-zoom-meeting-participants-challenges-ids-and-privacy-considerations"
  },
  {
    "title": "Zoom OAuth 2.0 Proof Key for Code Exchange (PKCE) Flow",
    "excerpt": "Learn how PKCE works and how to generate a code verifier and challenge for OAuth testing with Postman.",
    "date": "2023-09-27",
    "readTime": "4 min read",
    "tags": [
      "OAuth",
      "PKCE",
      "Postman"
    ],
    "url": "https://developers.zoom.us/blog/pcke-oauth-with-postman-rest-api/"
  },
  {
    "title": "Troubleshooting Meeting SDK signature validation",
    "excerpt": "Diagnose invalid SDK signatures, JWT payloads, timestamp issues and authentication errors.",
    "date": "2023-05-31",
    "readTime": "4 min read",
    "tags": [
      "Meeting SDK",
      "JWT",
      "Troubleshooting"
    ],
    "url": "https://developers.zoom.us/blog/troubleshooting-meeting-sdk-signature-validation/"
  },
  {
    "title": "How to create a user and assign scheduling privilege programmatically",
    "excerpt": "Use Zoom API endpoints to create a user and manage scheduling privileges.",
    "date": "2021-12-19",
    "readTime": "2 min read",
    "tags": [
      "REST API",
      "Scheduling",
      "Best Practices"
    ],
    "url": "https://developers.zoom.us/blog/create-a-user-assign-scheduling-privilege/"
  },
  {
    "title": "How to create a sample JWT for the Meeting SDK",
    "excerpt": "A historical guide to manually generating and inspecting a Meeting SDK JWT.",
    "date": "2021-08-13",
    "readTime": "3 min read",
    "tags": [
      "Meeting SDK",
      "JWT",
      "Authentication"
    ],
    "url": "https://developers.zoom.us/blog/create-sample-jwt-meeting-sdk/"
  }
];

// Temporarily omitted: "How to build AI powered applications with Zoom Meeting SDKs" and
// "Marketplace bot app submission guide". Their previous URLs returned 404 and no matching
// published Hashnode article was found. Restore only when a correct destination is available.
