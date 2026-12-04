# POBO LEARNERS — Setup Guide (Hinglish)

## Is ZIP mein kya hai?
- SEO-friendly public website pages
- Responsive dark premium UI
- Projects listing + individual crawlable project pages
- Daily challenge demo, leaderboard preview
- Login/signup demo screens (real authentication abhi connected nahi)
- `robots.txt`, `sitemap.xml`, `manifest.webmanifest`
- Open Graph metadata, canonical tags, basic structured data

## 1. Website ko pehle local test karo
1. ZIP extract karo.
2. `index.html` browser mein open karo.
3. Navigation, projects filters aur daily challenge test karo.
4. VS Code mein folder open karke Live Server extension se bhi run kar sakte ho.

## 2. GitHub Pages par publish
1. GitHub par `pobo-learners` naam ka public repository banao.
2. Is folder ke andar ki saari files/folders repository ke root mein upload karo.
3. GitHub repository > Settings > Pages.
4. Source: Deploy from a branch.
5. Branch: `main`, folder: `/(root)`, Save.
6. Publish hone ke baad URL kuch aisa hoga:
   `https://YOUR-USERNAME.github.io/pobo-learners/`

## 3. SEO placeholders replace karna (bahut zaroori)
Publish hone ke baad apne exact URL ko replace karo:
- `https://YOUR-DOMAIN.example` in every HTML canonical/og:url
- `robots.txt` Sitemap URL
- `sitemap.xml` ke har `<loc>` URL
- `assets/og-cover.svg` is generic; social image ke liye custom PNG/JPG bhi use kar sakte ho.
- `contact.html` mein `YOUR-SUPPORT-EMAIL@example.com` ko real support email se replace karo.

GitHub Pages project-site base URL ke saath pages ke canonical URLs mein `/pobo-learners/` path include hona chahiye. Example:
`https://YOUR-USERNAME.github.io/pobo-learners/projects.html`

## 4. Google Search Console
1. https://search.google.com/search-console kholo.
2. Add property > URL prefix.
3. Exact GitHub Pages URL paste karo.
4. HTML tag method select karke Google ka meta verification tag har homepage `<head>` mein add karo.
5. GitHub par commit/push karo, published page check karo, phir Verify.
6. Sitemaps > `sitemap.xml` > Submit.
7. URL Inspection mein homepage aur important public project URLs test karo; eligible pages ke liye Request Indexing.

Google indexing / ranking guarantee nahi karta. Original, helpful public project descriptions add karte raho.

## 5. Important: Backend status
Ye deliverable abhi working static website + front-end demo hai. Login/signup form deliberately real account create nahi karta. Demo leaderboard names/XP are illustrative. Projects are sample briefs.

Real multi-user app ke liye Firebase Authentication + Firestore + secure Cloud Functions/backend chahiye:
- Firebase Auth: email/password and optionally Google sign-in
- Firestore: users, projects, submissions, tests, daily challenges, XP ledger, certificates
- Cloud Functions: validate submissions, award XP, compute leaderboard, issue certificate IDs
- Firestore Security Rules: students can only access permitted data; admin writes restricted to verified admin UID/custom claims
- Never put Firebase Admin SDK credentials or service-account keys in browser JavaScript.
- Never trust client-side XP, test scores, #1-duration claims or certificate issuance.
- A public static site cannot safely enforce admin access by hiding an admin button.

## 6. Before real public launch
- Replace placeholder canonical URLs and sitemap URLs.
- Replace support email.
- Write a complete privacy policy and terms before collecting personal data.
- Decide age policy and safe handling of minors' data.
- Remove demo names/XP or replace with verified real data.
- Add accessible forms, moderation/reporting and secure file submission rules.
- Check mobile layout and PageSpeed.
