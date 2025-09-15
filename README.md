
# Quick_Polls

Quick_Polls is a simple Node.js application that allows users to create polls, vote on options, and see real-time results. It uses **Express.js**, **EJS** templating, **MongoDB Atlas**, and **Axios** for frontend API calls.

---

## Features

- Create polls with multiple options
- Vote on poll options
- View live poll results with percentage bars
- Responsive UI using Bootstrap 5
- MongoDB Atlas for data storage

---

## Technologies Used

- **Node.js** & **Express.js** – backend server  
- **EJS** – templating engine for dynamic pages  
- **MongoDB Atlas** – cloud database  
- **Axios** – AJAX requests for voting  
- **Bootstrap 5** – responsive styling  

---

## Installation and Setup

Follow these steps to run the project locally:

1. **Clone the repository:**

```bash
git clone https://github.com/Shivam10251/Quick_Polls.git
cd Quick_Polls

├─ .gitignore
└─ README.md
```

2. **Install Dependencies:**

To install all required packages, run:

```bash
npm install
```

3. **Start the Server:**

```bash
npm start
```

4. **Open in your Browser:**

```bash
http://localhost:8004
```

## Available Routes

The application has the following routes:

- **`/polls`** → List all polls  
- **`/polls/new`** → Create a new poll  
- **`/polls/:id`** → View a specific poll and vote  
- **`/polls/:id/vote`** → Submit a vote for a poll




