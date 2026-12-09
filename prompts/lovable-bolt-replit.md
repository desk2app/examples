# Prompt for Lovable, Bolt, Replit or Base44

Add the desk2app MCP server (`https://desk2app.com/mcp`) in your builder's MCP/connector settings if it supports it. Then paste:

> Use desk2app to make this app available on iPhone. Register the app, verify the domain, add a "Connect mobile app" page for logged-in users that shows the pairing QR code, and send a push notification with a deep link whenever a new record is created. Keep the desk2app API key server-side only (in secrets), never in frontend code.

Without MCP, paste this instead:

> Integrate desk2app (https://desk2app.com/llms.txt) for push notifications and phone access. Read the quickstart at https://desk2app.com/docs/quickstart.md, use the REST API from a server function or edge function with the secret DESK2APP_API_KEY, add a "Connect mobile app" page that calls POST /v1/pairing-tokens and shows https://desk2app.digeo.nl/p/<code>/qr.svg, and send POST /v1/notifications with a deepLink when a new record is created.
