# n8n: push notifications and Face ID approvals with desk2app

Import `desk2app-notify-and-approve.json` in n8n (**Workflows → Import from file**). Set the environment variable `DESK2APP_API_KEY` (or replace the header value with an n8n credential).

- **Send notification**: one HTTP Request node posts to `/v1/notifications`. Without `userId` it reaches everyone connected to the system.
- **Request approval → Wait → Check decision**: asks for approval on your iPhone, checks every 30 seconds, and continues only when you approved with Face ID.

Guide: https://desk2app.com/integrations/n8n
