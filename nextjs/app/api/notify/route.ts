// Server-side only: send a push notification that opens the right page in your web app.
// npm install @desk2app/sdk   ·   DESK2APP_API_KEY in .env (never in client code)
import { Desk2App } from '@desk2app/sdk';

const d2a = new Desk2App({ apiKey: process.env.DESK2APP_API_KEY! });

export async function POST(req: Request) {
  const { userId, leadId, company } = await req.json();
  const r = await d2a.notifications.send({ userId, title: 'New lead', body: company, deepLink: `/leads/${leadId}` });
  return Response.json(r);
}
