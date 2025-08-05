
# She Can Foundation – Official Website

This is the official website for She Can Foundation, a nonprofit initiative dedicated to empowering women through education, skills, and community support.

---

## 1. Tech Stack

- **Frontend**: React (Vite), HTML, CSS, JavaScript  
- **Backend**: Express.js, Node.js  
- **Database**: PostgreSQL, SQL

---

## 2. Getting Started – Local Setup

### Step-by-Step

```bash
# Clone the repository
git clone https://github.com/ashie188/She_Can_Foundation.git

# Navigate to frontend
cd frontend
npm install
npm run dev
```

This will start the React app at: [http://localhost:5173](http://localhost:5173)

```bash
# In a new terminal window, navigate to backend
cd backend
npm install
```

### PostgreSQL Database Setup

Open your PostgreSQL CLI or pgAdmin and run the following SQL commands:

```sql
CREATE DATABASE shecan_db;

CREATE TABLE interns (
    id SERIAL PRIMARY KEY,
    fullName TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    qualification TEXT NOT NULL,
    enterskillset TEXT NOT NULL
);
```

### Setup Environment Variables

Create a `.env` file in the `backend` directory with the following content:

```
postgres_database_name=your_database_name
postgres_password=your_database_password
postgres_port=your_postgres_port
```

### Start the Backend

```bash
node Server.js
```

Your backend will run at: [http://localhost:3000](http://localhost:3000)

---

## 3. Contact

Email: **ashutoshhamand145@gmail.com**
