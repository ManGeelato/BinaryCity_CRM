# CRM Client-Contact Management System

## 📌 Overview

This is a simple CRM (Customer Relationship Management) system that allows users to manage Clients and Contacts, and link them through a many-to-many relationship.

The application demonstrates:

* Clean backend architecture (Node.js + Express)
* Relational database design (PostgreSQL)
* Frontend interaction using vanilla JavaScript (AJAX)
* Implementation of core CRUD operations and relationships

---

## 🚀 Features

### Clients

* Create new clients
* View all clients (sorted alphabetically)
* Automatically generate client codes (e.g. **FNB001**)
* Display client details

### Contacts

* Create new contacts
* View all contacts

### Relationships

* Link contacts to clients (many-to-many)
* View all contacts linked to a client
* Unlink contacts from clients

---

## 🧱 Tech Stack

* **Backend:** Node.js, Express
* **Database:** PostgreSQL
* **Frontend:** HTML, CSS, JavaScript (Fetch API)
* **Environment Management:** dotenv

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd crm-app
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=3000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=crm_app
DB_PASSWORD=your_password
DB_PORT=5432
```

---

### 4. Setup PostgreSQL Database

Create database:

```sql
CREATE DATABASE crm_app;
```

Run the following SQL:

```sql
CREATE TABLE clients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE contacts (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE client_contacts (
    client_id INT REFERENCES clients(id) ON DELETE CASCADE,
    contact_id INT REFERENCES contacts(id) ON DELETE CASCADE,
    PRIMARY KEY (client_id, contact_id)
);
```

---

### 5. Run the application

```bash
nodemon start
```

Open in browser:

```
http://localhost:3000
```

---

## 🧪 API Testing (Postman)

### Create Client

**POST** `/clients`

```json
{
  "name": "First National Bank"
}
```

---

### Get Clients

**GET** `/clients`

---

### Create Contact

**POST** `/contacts`

```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com"
}
```

---

### Get Contacts

**GET** `/contacts`

---

### Link Contact to Client

**POST** `/clients/:clientId/contacts`

```json
{
  "contactId": 1
}
```

---

### Get Client Contacts

**GET** `/clients/:clientId/contacts`

---

### Unlink Contact

**DELETE** `/clients/:clientId/contacts/:contactId`

---

## 🧠 Design Decisions

* Used a **junction table** (`client_contacts`) to handle many-to-many relationships
* Implemented **MVC structure** for scalability and maintainability
* Used **AJAX (Fetch API)** for dynamic frontend updates
* Generated client codes dynamically based on name + ID

---

## 📌 Notes

* Client codes follow format: **INITIALS + ID (padded)**
  Example:
  `First National Bank → FNB001`

* `.env` is excluded from version control for security

---

## 📷 Usage Flow

1. Create Clients
2. Create Contacts
3. Select a Client
4. Link Contacts to the Client
5. View and Unlink Contacts

---

## 👨‍💻 Author

Emmanuel Kaome

---
