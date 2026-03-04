# CuisineConnect

This README provides an overview of the directory structure for the CuisineConnect project, built using the MERN (MongoDB, Express.js, React.js, Node.js) stack.


## Directory Structure

```
bash
CuisineConnect/
│
├── client/                          # Frontend (React.js) code
│   ├── public/                      # Public assets like HTML, images, icons
│   │   └── index.html               # Main HTML file
│   ├── src/                         # Source code for the frontend
│   │   ├── components/              # Reusable components (Navbar, Footer, etc.)
│   │   ├── pages/                   # Pages (Home, Menu, Order, etc.)
│   │   ├── services/                # API calls and utility services
│   │   ├── App.js                   # Main React App component
│   │   └── index.js                 # Entry point for React
│   └── package.json                 # Frontend dependencies and scripts
│
├── server/                          # Backend (Node.js and Express.js) code
│   ├── config/                      # Configuration files (DB connection, etc.)
│   ├── controllers/                 # Route handlers and logic
│   ├── models/                      # MongoDB data models (User, Order, etc.)
│   ├── routes/                      # Express routes (API endpoints)
│   ├── middleware/                  # Authentication, error handling middleware
│   ├── utils/                       # Utility functions and helpers
│   ├── app.js                       # Main backend server file
│   └── package.json                 # Backend dependencies and scripts
│
├── database/                        # MongoDB database configurations and seed data
│   └── seed.js                      # Script to populate the database with initial data
│
├── docs/                            # Project documentation (design, planning, etc.)
│   └── requirements.md              # Project requirements and use cases
│
├── tests/                           # Automated tests for frontend and backend
│   ├── frontend/                    # Frontend test cases (React component testing)
│   └── backend/                     # Backend test cases (API and model tests)
│
├── .gitignore                       # Files and directories to be ignored by Git
├── README.md                        # Project overview, setup instructions, and usage
└── LICENSE                          # License file for the project

```


## Tech Stack

**Client:** Contains the frontend code using React.js. All React components, pages, and assets are stored here.

**Server:** Contains the backend API and server logic using Node.js and Express.js. It includes models, controllers, routes, and middleware.

**database:** Contains database configuration and a seed file to populate initial data for testing.

**docs:** Includes project documentation such as requirements, design docs, and planning files.

**tests:** Contains unit and integration test cases for both frontend and backend.

**README.md:** The current README file with instructions, project structure, and usage details.

**.gitignore:** Specifies which files or directories should be ignored by Git.




## Getting Started

1. Clone the repository:

```bash
  git clone https://github.com/your-username/CuisineConnect.git
```

2. Navigate into the project directory and install dependencies for both client and server:
```bash
cd CuisineConnect/client && npm install
cd ../server && npm install
```

3. Start the development servers:
```bash
cd ../client && npm start
cd ../server && npm run dev
```




