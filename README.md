# desk2app examples

Copy-paste examples for [desk2app](https://desk2app.com): one iPhone app for the web apps, automations and AI agents you build. Push notifications that open the right page, Face ID approvals, pairing by QR code.

| Folder | What |
|---|---|
| [`n8n/`](n8n) | Importable n8n workflow: send a notification, and wait for a Face ID approval |
| [`cron/`](cron) | `notify.sh`: push notification from any script or cron job |
| [`nextjs/`](nextjs) | Next.js route that sends a deep-link notification + "Connect mobile app" page with QR code |
| [`prompts/`](prompts) | Ready prompts for Lovable, Bolt, Replit, Base44, and an `AGENTS.md` block |

GitHub Actions: [desk2app/notify-action](https://github.com/desk2app/notify-action).

## Get a key

Install [desk2app](https://apps.apple.com/app/desk2app/id6843775882), then in the [dashboard](https://desk2app.com/dashboard) add your web app (or **a system without a website**), create a server key and scan the pairing code. Or let your AI assistant do it: add the MCP server `https://desk2app.com/mcp` ([Claude connector directory](https://claude.ai/directory/desk2app)).

Docs: [quickstart](https://desk2app.com/docs/quickstart) · [MCP](https://desk2app.com/docs/mcp) · [n8n](https://desk2app.com/integrations/n8n) · [GitHub Actions](https://desk2app.com/integrations/github-actions) · [cron](https://desk2app.com/integrations/cron)

MIT License · [DIGEO](https://digeo.nl)

## Questions people ask

- [13 ways to send push to your iPhone](https://desk2app.com/blog/push-notifications-iphone-options-compared)
- [Approve an AI agent's actions from your phone](https://desk2app.com/answers/approve-ai-agent-actions-from-phone)
- [Approve an n8n workflow from your phone](https://desk2app.com/answers/n8n-approval-on-phone)
- [Phone alert when a cron job fails](https://desk2app.com/answers/cron-job-failure-phone-alert)
- [Lovable app on iPhone without the App Store](https://desk2app.com/answers/lovable-app-on-iphone-without-app-store)

