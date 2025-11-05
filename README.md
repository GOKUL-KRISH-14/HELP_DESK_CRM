# HELP_DESK_CRM
The Help Desk CRM System is a full-stack web application designed to streamline support ticket management for organizations. 

It allows:

Users to submit, track, and manage tickets.

Admins to manage users, respond to tickets, and resolve issues quickly.

Why use it?

✅ Modern, responsive design with TailwindCSS

✅ Secure JWT-based authentication

✅ Real-time ticket status tracking

✅ Easy CRUD operations for tickets and users

🖥️ Features
User Features ✨

🔹 Register and login securely

🔹 Create, view, and edit tickets

🔹 Track ticket status (Open / Resolved)

🔹 View ticket history

Admin Features 👑

🔹 Admin login

🔹 View all tickets from all users

🔹 Respond to tickets and mark as resolved

🔹 Manage users efficiently

General Features 🌟

🔹 Modern, responsive dashboard

🔹 REST API integration via Axios

🔹 Loading states and error handling

🔹 Modular, scalable architecture

🛠️ Technologies Used
Front-End 💻

React.js (UI & components)

React Router (Routing)

Axios (HTTP client)

TailwindCSS (Styling)

React Icons (Icons & visuals)

React Context API (Authentication state)

Back-End ⚙️

Node.js (Runtime)

Express.js (API framework)

MongoDB ATLAS

JWT (Authentication & Authorization)

Bcrypt.js (Password hashing)

Tools & Utilities 🧰

Vite (Fast dev server & build tool)

Postman (API testing)

Git & GitHub (Version control)

ESLint & Prettier (Code formatting & linting)

📁Folder Structure

Front-End
src/
├─ api/            # Axios API calls
├─ assets/         # Images, icons, logos
├─ components/     
│  ├─ Auth/        # Login, Register components
│  ├─ Tickets/     # TicketList, TicketCreate, TicketDetails
│  └─ Users/       # UsersList
├─ context/        # AuthContext
├─ pages/          # Home, Dashboard
├─ routes/         # ProtectedRoute, ProtectedAdminRoute
├─ App.jsx
└─ main.jsx

Back-End

backend/
├─ controllers/    # TicketController, UserController, AdminController
├─ models/         # Ticket.js, User.js, Admin.js
├─ routes/         # ticketRoutes.js, userRoutes.js, adminRoutes.js
├─ middleware/     # authMiddleware.js
└─ server.js       # Entry point

⚡ Setup Instructions

Front-End :

cd frontend
npm install
npm run dev

Back-End :

cd backend
npm install
npm run dev

Environment Variables (.env) :

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000

✅ Project Status
Fully functional user and admin dashboards
Secure authentication with JWT
CRUD operations for tickets and users
Responsive design across all devices

🤝 Contributions
Contributions, issues, and feature requests are welcome!
Feel free to fork the repo and submit a pull request.

