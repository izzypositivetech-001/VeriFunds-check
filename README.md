# VeriFunds - Blockchain Transaction Verification

A modern, blockchain-powered transaction verification system for Nigerian banks.

## 🚀 Features

- ✅ Real-time transaction verification
- ✅ Blockchain verification trail
- ✅ NIP integration
- ✅ Multi-bank support
- ✅ Fraud detection
- ✅ Distributed node architecture

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **API:** Vercel Serverless + Blockchain Nodes

## 🌐 Environment Variables

Create a `.env` file:

```
VITE_API_BASE_URL=https://wema-verifunds.vercel.app/api
VITE_BLOCKCHAIN_API=https://verified-block-mock.onrender.com
```

## 📁 Project Structure

```
verifunds-frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── transaction/
│   ├── hooks/
│   ├── services/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🧪 Testing Transaction IDs

- **Successful:** `001ABCD1234567`
- **Pending:** `PABCD1234567890`
- **Failed:** `FABCD1234567890`
- **Fake:** `9ABCD1234567890`

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to Vercel for auto-deployment.

## 📄 License

MIT

## 👥 Team

Built for Wema Hackaholics 6.0 Hackathon

---

**VeriFunds** - Stop payment fraud before it happens.