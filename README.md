# TaskFlow (React + Firebase)
1. At console.firebase.google.com create a project, then add a Web app (</> icon).
2. Authentication > Sign-in method: enable Email/Password.
3. Firestore Database: create a database. In the Rules tab paste `firestore.rules` and Publish.
4. Copy `.env.example` to `.env` and fill in the values from your web app config.
5. `npm install`, then `npm run dev`.

Deploy on Vercel: import the repo, add the same four variables. Then add your Vercel domain under
Authentication > Settings > Authorized domains.
