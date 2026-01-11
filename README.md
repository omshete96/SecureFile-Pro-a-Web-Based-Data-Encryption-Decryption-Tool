# SecureFile Pro 🔐

A web-based RSA + AES hybrid encryption tool built with Next.js frontend, Node.js/Express.js backend API, and C++ encryption engine.

![SecureFile Pro](https://img.shields.io/badge/Encryption-RSA%20%2B%20AES-blue)
![OpenSSL](https://img.shields.io/badge/OpenSSL-3.6.0-green)
![Next.js](https://img.shields.io/badge/Next.js-14-black)

## Features

- 🔑 **RSA-2048 Key Pair Generation** - Standard OpenSSL PEM format
- 🔒 **Hybrid Encryption** - RSA for key exchange + AES for data
- 🔐 **Password Encryption** - PBKDF2 key derivation with wrong-password detection
- ✅ **Checksum Verification** - SHA-256 based integrity verification
- 📁 **Large File Support** - Streaming encryption for any file size
- 🌐 **Web Interface** - Beautiful, responsive Next.js UI

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | Next.js 14, React, Tailwind CSS |
| Backend API | Node.js, Express.js |
| Encryption Engine | C++ with OpenSSL CLI |
| Cryptography | RSA-2048, AES-256, SHA-256, PBKDF2 |