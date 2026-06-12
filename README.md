 User Authentication System

A secure backend authentication system built with Node.js, Express.js, MongoDB, and JWT. This project implements user registration, email verification using OTP, login/logout functionality, access token and refresh token authentication, session management, and refresh token rotation.

## Features

### Authentication

* User Registration
* User Login
* User Logout
* Logout from All Devices
* Get Current User Profile (`getMe`)

### Email Verification

* OTP Generation
* Email Verification using OTP
* OTP Hashing for Security
* One-Time OTP Usage

### JWT Authentication

* Access Tokens (Short-Lived)
* Refresh Tokens (Long-Lived)
* Refresh Token Rotation
* Protected Routes

### Session Management

* Track Active User Sessions
* Store Session Information

  * User ID
  * Refresh Token Hash
  * IP Address
  * User Agent
* Session Revocation
* Multi-Device Logout Support

### Security Features

* Password Hashing using SHA-256
* Refresh Token Hashing
* HTTP-Only Cookies
* Secure Cookies
* JWT Signature Verification
* Session Revocation Mechanism

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (jsonwebtoken)
* Crypto
* Morgan
* Cookie Parser

---

# Project Structure

```plaintext
src/
│
├── config/
│   ├── config.js
│   └── database.js
│
├── controllers/
│   └── auth.controller.js
│
├── models/
│   ├── user.model.js
│   ├── otp.model.js
│   └── session.model.js
│
├── routes/
│   └── auth.routes.js
│
├── middleware/
│
├── app.js
└── server.js
```

---

## API Endpoints

### Register User

```http
POST /api/auth/register
```

Request Body:

```json
{
  "username": "john",
  "email": "john@example.com",
  "password": "password123"
}
```

---

### Verify Email

```http
POST /api/auth/verify-email
```

Request Body:

```json
{
  "email": "john@example.com",
  "otp": "123456"
}
```

---

### Login

```http
POST /api/auth/login
```

Request Body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

---

### Get Current User

```http
GET /api/auth/me
```

Headers:

```plaintext
Authorization: Bearer <access_token>
```

---

### Refresh Access Token

```http
POST /api/auth/refresh-token
```

Uses refresh token stored in HTTP-only cookie.

---

### Logout

```http
POST /api/auth/logout
```

Revokes current session and clears refresh token cookie.

---

### Logout All Devices

```http
POST /api/auth/logout-all
```

Revokes all active sessions associated with the authenticated user.

---

## Authentication Flow

### Registration

```plaintext
User Registers
      ↓
User Created
      ↓
OTP Generated
      ↓
OTP Hash Stored
      ↓
OTP Sent to Email
```

### Email Verification

```plaintext
User Enters OTP
      ↓
OTP Hash Compared
      ↓
User Verified
      ↓
OTP Deleted
```

### Login

```plaintext
Email + Password
      ↓
Credentials Verified
      ↓
Refresh Token Created
      ↓
Refresh Token Hash Stored
      ↓
Session Created
      ↓
Access Token Created
```

### Token Refresh

```plaintext
Access Token Expires
      ↓
Refresh Token Sent
      ↓
Session Verified
      ↓
New Access Token Created
      ↓
Refresh Token Rotated
```

### Logout

```plaintext
Refresh Token Received
      ↓
Session Found
      ↓
Session Revoked
      ↓
Cookie Cleared
```

---

## Environment Variables

Create a `.env` file:

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to project directory:

```bash
cd user-authentication-system
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

---

## Future Improvements

* Password Reset via Email
* Google OAuth Authentication
* Role-Based Access Control (RBAC)
* Account Locking on Multiple Failed Attempts
* Rate Limiting
* Two-Factor Authentication (2FA)
* Email Expiry for OTPs
* Redis Session Storage

---

## Author
Sujal Jondhale

Developed as a backend authentication project to understand secure authentication systems, JWT-based authorization, refresh token rotation, session management, and MongoDB integration.
