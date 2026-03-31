# 🔐 Secure Auth & CRUD API
A production-grade Node.js/Express REST API featuring secure authentication, JWT management, and comprehensive input validation. Built for reliability, security, and scale.

## 🚀 Features
- ✅ **Secure Auth**: `bcrypt` (cost 12) hashing + `jsonwebtoken` (1d expiry)
- 🛡️ **Input Validation**: `zod` schemas prevent injection & malformed payloads
- 🔒 **Security Headers**: `helmet` + strict CORS + rate limiting (`express-rate-limit`)
- 📦 **Database**: `better-sqlite3` (ACID-compliant, zero-config)
- 🎯 **IDOR Protection**: Users can only access their own data via JWT claims

## 🛠️ Tech Stack
`Node.js` • `Express` • `SQLite` • `bcrypt` • `jsonwebtoken` • `zod` • `helmet` • `express-rate-limit`

## 🧪 Quick Test
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Secure123!","name":"Dev"}'