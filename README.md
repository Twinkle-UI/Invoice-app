# Invoice Generator (Skillsilo)

Production-ready GST invoice generator built with **React 18 + Vite + Firebase Firestore**.

Features:
- ✅ Auto-incrementing invoice numbers (synced across devices)
- ✅ Today's date auto-fills, editable via date picker
- ✅ Readonly Billed By + Bank Details (your company info)
- ✅ Editable Billed To (student/client details)
- ✅ Print + PDF download (with html2canvas + jsPDF)
- ✅ Logo support in header
- ✅ Auto-calculated CGST/SGST/Total
- ✅ Number to words (Indian format: lakhs, crores)

---

## 📁 Project Structure

```
invoice-app/
├── .env.example            # Template for Firebase secrets
├── .gitignore              # Keeps .env safe
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx                     # Top-level state container
    ├── firebase.js                 # Firebase initialization
    │
    ├── components/
    │   ├── InvoiceForm.jsx         # Editable form panel
    │   └── InvoicePreview.jsx      # Rendered invoice + PDF download
    │
    ├── hooks/
    │   ├── useInvoiceItems.js      # Add/remove/update line items
    │   └── usePdfExport.js         # Async PDF download + counter increment
    │
    ├── utils/
    │   ├── formatters.js           # ₹/date/number-to-words helpers
    │   ├── calculations.js         # GST math + totals
    │   └── invoiceNumber.js        # Firebase counter (atomic)
    │
    ├── data/
    │   └── defaultInvoice.js       # Initial invoice data
    │
    ├── assets/
    │   └── skillsilo-logo.webp     # Brand logo
    │
    └── styles/
        ├── global.css
        ├── App.css
        ├── InvoiceForm.css
        └── InvoicePreview.css
```

---

## 🚀 Local Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Setup Firebase

1. Go to https://console.firebase.google.com → Create project
2. Enable **Firestore Database** (test mode, Mumbai region)
3. In **Firestore Rules**, paste:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /counters/{counter} {
         allow read, write: if true;
       }
     }
   }
   ```
4. Register a Web App, copy the config values

### 3. Create `.env` file at project root

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 4. Run dev server
```bash
npm run dev
```

Open http://localhost:5173

---

## 🌐 Deploy to Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/invoice-app.git
git push -u origin main
```

> `.env` will NOT be pushed (it's in `.gitignore`) — secrets are safe.

### 2. Import on Vercel
1. Go to https://vercel.com → Add New → Project
2. Import the GitHub repo 
3. Framework preset will auto-detect as **Vite**
4. **Add Environment Variables** (same 6 keys as `.env`)
5. Click **Deploy**

### 3. Restrict Firebase API key (security)
After deploying, go to Google Cloud Console → API Credentials → Browser key:
- Restrict to your domain (e.g., `https://your-app.vercel.app/*`)
- API restrictions → Allow only Cloud Firestore API

---

## 🧠 How It Works

```
User opens app
   │
   ▼
App.jsx loads → useEffect fires
   │
   ▼
getCurrentInvoiceNumber() reads Firestore
   │
   ▼
UI shows current invoice number (e.g., #098)
   │
   ▼
User edits client details / items
   │
   ▼
User clicks "Download PDF"
   │
   ▼
usePdfExport:
   1. html2canvas captures the invoice DOM
   2. jsPDF saves the file
   3. generateNextInvoiceNumber() atomically increments Firestore
   4. Calls onPdfDownloaded(newNumber)
   │
   ▼
App.jsx updates state → UI shows next number (#099)
```

---

## 🛡️ Security Notes

- **`.env` is in `.gitignore`** — never commit secrets
- **Firestore rules** limit writes to `counters/` only
- **API key should be HTTP-referrer restricted** in Google Cloud Console
- For production with multiple users, add Firebase Authentication

---

Built for **Skillsilo E-Learnings Private Limited** 💙
