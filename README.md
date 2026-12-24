# SplitEasy – Group Expense Tracker

SplitEasy is a full-stack group expense management application that helps friends and groups track shared expenses, manage members, and calculate individual balances.

Built as part of the **CodGen Virtual Internship Program – Week 2 (MERN Full Stack Track).**

## Features

- Create and manage group members
- Add and remove people
- Record expenses with descriptions, amounts, and payer details
- View recent expenses
- Update and delete expenses through the REST API
- Automatically delete a person's expenses when that person is removed
- Calculate total group spending
- Calculate equal expense shares and individual balances
- Persistent database storage using MongoDB Atlas
- Responsive React dashboard

## Tech Stack

**Frontend**
- React
- JavaScript
- Vite
- Axios
- CSS3
- Lucide React

**Backend**
- Node.js
- Express.js
- Mongoose
- MongoDB Atlas
- REST API

## Project Structure

```text
SplitEasy-KabirSingh/
│
├── server/
│   ├── models/
│   │   ├── person.js
│   │   └── expense.js
│   ├── routes/
│   │   └── api.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── src/
│   ├── components/
│   ├── api.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── public/
├── package.json
└── README.md
```

## REST API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/people` | Get all people |
| POST | `/people` | Add a person |
| DELETE | `/people/:id` | Delete a person and their expenses |
| GET | `/expenses` | Get all expenses |
| POST | `/expenses` | Create an expense |
| PUT | `/expenses/:id` | Update an expense |
| DELETE | `/expenses/:id` | Delete an expense |

### Validation

- Person name is required.
- Duplicate people are rejected.
- Expense description is required.
- Expense amount must be greater than zero.
- The payer must be an existing person.
- Invalid IDs and missing records return appropriate errors.

## How to Run Locally

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account

### 1. Clone the repository

```bash
git clone https://github.com/kabirsinghapril-collab/spliteasy-KabirSingh.git
cd SplitEasy-KabirSingh
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory.

Use the `.env.example` file as a reference.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your MongoDB Atlas connection string.

### 5. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

The frontend runs at the Vite localhost URL, usually:

`http://localhost:5173`

## Data Persistence

SplitEasy uses MongoDB Atlas to store people and expenses.

The React frontend communicates with the Express backend using Axios.

Data is retrieved from the database when the application starts, so saved people and expenses remain available after a browser refresh.

## Testing

The REST API can be tested using Thunder Client or Postman.

Test the seven endpoints, including successful requests and invalid input cases.

## Production Build

From the project root:

```bash
npm run build
```

## Security

- Database credentials are stored in environment variables.
- `.env` files are excluded from Git.
- Never commit MongoDB credentials or other secrets to the repository.

## Author

**Kabir Singh**

GitHub: https://github.com/kabirsinghapril-collab

---

Built with React, Node.js, Express, and MongoDB as part of the CodGen Virtual Internship Program.
