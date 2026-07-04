# 🚀 Mini-Nixtap

A smart NFC & QR Code based Digital Business Card application that replaces traditional paper business cards with a modern digital profile.

Users can create their own digital business card, share it instantly using QR codes, and visitors can view professional information online.

---

## 📌 Project Overview

Mini-Nixtap is a full-stack web application developed using **Spring Boot** and **React.js**.

The application allows users to generate digital business cards by entering their professional details. Visitors can access the card through a QR code or shared link without installing any application.

---

## ✨ Features

- Digital Business Card Generation
- Professional Profile Display
- Contact Information
- LinkedIn Profile Integration
- GitHub Profile Integration
- Email Support
- Phone Number Display
- Responsive User Interface
- REST API Backend
- MySQL Database Integration

---

## 🛠️ Technology Stack

### Frontend

- React.js
- Vite
- HTML5
- CSS3
- JavaScript
- Axios

### Backend

- Spring Boot
- Spring MVC
- Spring Data JPA
- Hibernate
- REST API

### Database

- MySQL

### Tools

- Git
- GitHub
- VS Code
- Eclipse
- Maven
- Postman

---

## 📂 Project Structure

```
Mini-Nixtap
│
├── nixtap-backend
│   ├── src
│   ├── pom.xml
│   └── ...
│
├── nixtap-frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── ...
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Dhananjay8795/Mini-Nixtap.git
```

---

### Backend Setup

```bash
cd nixtap-backend
```

Configure MySQL database in

```
src/main/resources/application.properties
```

Run the backend

```bash
./mvnw spring-boot:run
```

Backend runs on

```
http://localhost:8080
```

---

### Frontend Setup

```bash
cd nixtap-frontend
```

Install dependencies

```bash
npm install
```

Run frontend

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## 📡 API

| Method | Endpoint | Description |
|----------|-----------|-------------|
| POST | /api/business-card | Create Business Card |
| GET | /api/business-card/{id} | Get Business Card |

---

## 📷 Screenshots

### Home Page

(Add Screenshot Here)

### Business Card

(Add Screenshot Here)

---

## 👨‍💻 Developed By

**Dhananjay Yadav**

CDAC Student

GitHub:
https://github.com/Dhananjay8795

LinkedIn:
(Add your LinkedIn URL)

---

## 📄 License

This project is developed for educational purposes as a CDAC Mini Project.
