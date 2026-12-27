# 🧡 Aasra

**Aasra** (आसरा — "shelter" / "support") is an elderly-care web platform connecting senior citizens with verified volunteers. Seniors can request companionship, walking buddies, medicine delivery, home maintenance, tech help, doctor visits and more. Volunteers see nearby requests in real time and accept them.

**Live demo:** https://aasra-livid.vercel.app

Built senior-first: large text, high contrast, read-aloud, voice help, simple login, mobile responsive.

## ✨ Features

### 🧓 For Seniors (orange interface)
- Google login + Email OTP login
- Dashboard with bookings, mood check, Scam Shield, volunteer profiles
- Request a Companion / Same Companion, voice help that fills date, time, duration and help type
- First 5 sessions free; demo payment options (UPI / Card / Net Banking / Cash) only after free sessions
- SOS with emergency SMS to contacts including location link
- Medicines page with reminders and Health Report Explainer
- Contacts with call, message, WhatsApp voice/video, doctor contacts
- Happy Hours: Songs and Bhajans (Spotify-style), Health, Stories, Recipes, Remedies, Events, News (Discover-style cards opening full articles)
- Profile page with photo, personal details, Medical Vault, family contacts, sessions left, Edit Profile
- Sad mood for more than 2 days notifies volunteer and family

### 💚 For Volunteers (green interface, no earnings)
- Dashboard with Requested / Accepted tabs and SOS alerts
- Sessions page: Map View (Leaflet, nearby requests within 3 km, orange requested, green accepted, red SOS) and Calendar View
- Requested / Accepted / Completed tabs; completed cards show elder reviews
- Leaderboard, senior feedback, certificate download
- Profile with sessions, hours, rating, availability toggle, ID verification
- Badges by hours: Little Spark (10+), Gentle Soul (60+), Guiding Light (100+), Radiant Spirit (160+), Eternal Star (250+)
- Volunteers are not paid; Aasra is for people who genuinely care about elders

### ♿ Accessibility
| Setting | What it does |
|---|---|
| Text size | Normal / Large / Extra-large |
| High contrast | Black/yellow colours, respects selected text size |
| Read mode | Hover text is read aloud |
| Language | English / Hindi / Marathi (partial) |

## 🛠 Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router 7 |
| Styling | Tailwind CSS 4 |
| Animation / Icons | Framer Motion, Lucide React |
| Backend & Auth | Supabase (Postgres, Google + Email OTP auth, Realtime, Row Level Security) |
| Maps | Leaflet, Browser Geolocation |
| Deployment | Vercel (frontend root: `frontend`) |

## 🔗 Routes
| Route | Page |
|---|---|
| `/` | Home |
| `/auth` | Google / Email OTP login |
| `/onboarding` | Senior / volunteer profile setup |
| `/dashboard` | Senior dashboard |
| `/senior-hub` | Request companion |
| `/medicine` | Medicines |
| `/emergency-contacts` | Contacts |
| `/happy-hours` | Happy Hours |
| `/profile` | Profile |
| `/volunteer-hub` | Volunteer dashboard |
| `/volunteer-sessions` | Volunteer sessions map/calendar |
| `/volunteer-leaderboard` | Leaderboard |

## 🚀 Getting Started
```bash
cd frontend
npm install
```
Create `frontend/.env.local`:
```env
VITE_SUPABASE_URL=https://<your-project>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-public-key>
```
Run:
```bash
npm run dev
```

Supabase tables: `profiles`, `credits`, `service_requests`, `sessions`, with Row Level Security. Enable Google and Email providers in Supabase Auth, set Site URL and redirect URLs to your deployed domain.

## 📁 Deployment
Frontend on Vercel: root directory `frontend`, build `npm run build`, output `dist`, environment variables above, SPA rewrite to `index.html`.

## 💳 Pricing
- First 5 sessions free
- Monthly Plan: ₹2,000/month + travel
- Session Plan: ₹500/session
- Travel at actual fare or ₹10/km; one session up to 1 hour

## 🗺 Roadmap
- Publish Google OAuth for all users, privacy policy page
- Real SMS/WhatsApp notifications, real payments
- Full multi-language translation
- In-app chat/calls, background-check status

## 🤝 Contributing
Open an issue first for major changes.
