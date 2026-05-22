# 🚀 DecodeLabs — Project 2: Backend API Development
**Batch 2026 | Full Stack Development Industrial Training**

---

## 📌 Project Overview
A RESTful API built with **Node.js + Express** covering:
- ✅ GET & POST endpoints
- ✅ Input handling & data validation
- ✅ Proper HTTP status codes (200, 201, 400, 401, 404, 500)
- ✅ RESTful naming conventions
- ✅ Error handling middleware
- ✅ Modular MVC structure

---

## 🗂️ Project Structure

```
backend-api-project/
├── server.js                  ← Entry point
├── package.json
├── routes/
│   ├── users.js               ← User routes
│   ├── products.js            ← Product routes
│   └── auth.js                ← Auth routes
├── controllers/
│   ├── userController.js      ← User business logic
│   ├── productController.js   ← Product business logic
│   └── authController.js      ← Auth logic (register/login)
└── middleware/
    ├── validate.js            ← Input validation
    └── errorHandler.js        ← 404 & 500 error handlers
```

---

## ⚙️ Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start server (production)
npm start

# 3. Start server (development with auto-reload)
npm run dev
```

Server runs at: **http://localhost:3000**

---

## 📡 API Endpoints

### 🏠 Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Server status & endpoint list |

---

### 👤 Users — `/api/users`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users?name=alice` | Search users by name |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

**POST /api/users — Request Body:**
```json
{
  "name": "Vijey Prasanna",
  "email": "vijey@devverse.com",
  "age": 20
}
```

---

### 📦 Products — `/api/products`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products?category=Electronics` | Filter by category |
| GET | `/api/products?inStock=true` | Filter by stock |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create new product |
| DELETE | `/api/products/:id` | Delete product |

**POST /api/products — Request Body:**
```json
{
  "name": "Mechanical Keyboard",
  "price": 3500,
  "category": "Electronics",
  "inStock": true
}
```

---

### 🔐 Auth — `/api/auth`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user info |

**POST /api/auth/login — Request Body:**
```json
{
  "email": "admin@decodelabs.com",
  "password": "admin123"
}
```

---

## 🧪 Test with curl

```bash
# Health check
curl http://localhost:3000

# Get all users
curl http://localhost:3000/api/users

# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Vijey","email":"vijey@devverse.com","age":20}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@decodelabs.com","password":"admin123"}'

# Test 404 error
curl http://localhost:3000/api/unknown
```

---

## 📊 HTTP Status Codes Used

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET / DELETE |
| 201 | Created | Successful POST (new resource) |
| 400 | Bad Request | Validation failed / Duplicate |
| 401 | Unauthorized | Wrong credentials |
| 404 | Not Found | Resource not found |
| 500 | Server Error | Unexpected crash |

---

## 🧠 Key Concepts Demonstrated

| Concept | Implementation |
|---------|---------------|
| RESTful Naming | `/users`, `/products` (nouns, not verbs) |
| IPO Model | Input (body/params) → Process (controller) → Output (JSON) |
| Gatekeeper Rule | validateUser, validateProduct middleware |
| Statelessness | No server-side session; token pattern shown |
| Error Resilience | Global error handler catches all unhandled errors |

---

**Built for DecodeLabs Batch 2026 — Full Stack Development Industrial Training**
