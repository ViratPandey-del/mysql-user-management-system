# 🗄️ MySQL User Management System

A complete **User Management System** built using **Node.js, Express.js, MySQL, EJS, bcrypt, dotenv, and Method Override**. This project demonstrates full CRUD (Create, Read, Update, Delete) operations with secure password handling and a clean Express routing structure.

---

## 📌 Features

- ✅ View all users
- ✅ Display total number of users
- ✅ Add new users
- ✅ Update existing usernames
- ✅ Delete users after email & password verification
- ✅ Password hashing using bcrypt
- ✅ Dynamic routing with Express
- ✅ Environment variables using dotenv
- ✅ MySQL database integration
- ✅ Server-side rendering using EJS
- ✅ Method Override for PATCH & DELETE requests

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MySQL
- EJS
- bcrypt
- dotenv
- Method Override
- Faker.js (for generating sample users)

---

## 📂 Project Structure

```
mysql-user-management-system
│
├── node_modules/
├── views/
│   ├── home.ejs
│   ├── showusers.ejs
│   ├── add.ejs
│   ├── edit.ejs
│   └── delete.ejs
│
├── .env
├── .gitignore
├── index.js
├── schema.sql
├── package.json
└── README.md
```

---

## 🚀 Installation

Clone the repository

```bash
git clone https://github.com/yourusername/mysql-user-management-system.git
```

Move into the project

```bash
cd mysql-user-management-system
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=delta_app
PORT=8080
```

Import the database

```sql
SOURCE schema.sql;
```

Start the server

```bash
npm start
```

or

```bash
nodemon index.js
```

Open your browser

```
http://localhost:8080
```

---

## 📚 CRUD Operations

### Home Page

Displays the total number of registered users.

---

### Read Users

Displays all users stored in the MySQL database.

---

### Add User

Creates a new user.

- Username
- Email
- Password
- UUID

Passwords are hashed using **bcrypt** before storing.

---

### Update User

Allows changing the username only after verifying the correct password.

---

### Delete User

Deletes a user only when:

- Correct email is entered
- Correct password is entered

This prevents accidental deletion.

---

## 🔒 Security Features

- Passwords are never stored in plain text.
- bcrypt hashing is used before saving passwords.
- Password verification uses `bcrypt.compare()`.
- Environment variables protect database credentials.
- SQL placeholders (`?`) are used to prevent SQL Injection.

---

## 📖 What I Learned

During this project, I learned:

- Express Routing
- CRUD Operations
- REST Architecture
- Dynamic Routes
- Route Parameters
- MySQL Queries
- EJS Templating
- HTML Forms
- PATCH & DELETE requests
- Method Override
- Password Hashing
- Environment Variables
- Database Connectivity
- Error Handling
- Redirects
- SQL Injection Prevention

---

## 📸 Screenshots

### User List
![User List](screenshots/user-list.png)

### Edit User
![Edit User](screenshots/edit-user.png)

### Delete User
![Delete User](screenshots/delete-user.png)

---

## 🔮 Future Improvements

- User Login System
- User Registration Authentication
- JWT Authentication
- Sessions & Cookies
- Flash Messages
- Better UI with Bootstrap or Tailwind CSS
- Search Users
- Pagination
- Email Validation
- Responsive Design
- Admin Dashboard

---

## 👨‍💻 Author

**Virat Pandey**

B.Tech CSE Student | Full Stack Web Developer

Currently learning:

- MERN Stack
- Data Structures & Algorithms (Java)
- SQL & Database Design
- Backend Development

---

## ⭐ If you found this project useful, consider giving it a star!