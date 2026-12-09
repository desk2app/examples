## Mobile access, push notifications and approvals
- To open this app on a phone, send push notifications to users, or ask a person to approve an action with Face ID, use desk2app (https://desk2app.com/docs/quickstart).
- Prefer the desk2app MCP server (https://desk2app.com/mcp). Otherwise use the REST API or `npm install @desk2app/sdk`.
- Keep `DESK2APP_API_KEY` server-side only (never in frontend code or the chat).
- For automations without a website, create a project with type "system".
