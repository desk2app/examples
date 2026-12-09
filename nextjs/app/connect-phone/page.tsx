// "Connect mobile app" page for logged-in users: shows a QR code the desk2app app can scan.
import { Desk2App } from '@desk2app/sdk';

const d2a = new Desk2App({ apiKey: process.env.DESK2APP_API_KEY! });

export default async function ConnectPhone() {
  const userId = 'user-123'; // replace with the logged-in user's id from your auth
  const { url, code } = await d2a.pairing.create({ userId });
  return (
    <main style={{ maxWidth: 420, margin: '40px auto', textAlign: 'center', fontFamily: 'system-ui' }}>
      <h1>Connect your phone</h1>
      <p>Install desk2app from the App Store, then scan this code.</p>
      <img src={`https://desk2app.digeo.nl/p/${code}/qr.svg`} alt="Pairing QR code" width={220} height={220} />
      <p>Or open <a href={url}>{url}</a> on your phone, or type <b>{code}</b> in the app.</p>
    </main>
  );
}
