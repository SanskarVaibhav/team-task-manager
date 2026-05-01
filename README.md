# Team Task Manager
# 🚀 Team Task Manager

A full-stack backend application for managing teams, projects, and tasks with authentication and role-based access control.

---

## 📌 Features

- 🔐 User Authentication (Signup/Login with JWT)
- 📁 Project Management (Create & View Projects)
- 👥 Add Members to Projects
- ✅ Task Management
  - Create Tasks
  - Assign Tasks
  - Update Status (todo / in-progress / done)
  - Delete Tasks
- 📊 Dashboard Stats (Total / Completed / Pending Tasks)
- 🔒 Protected Routes (JWT Middleware)
- 🧠 Ownership-based Authorization

---

## 🛠️ Tech Stack

- Backend: Node.js, Express.js
- Database: MongoDB (Mongoose)
- Authentication: JWT (JSON Web Token)
- Deployment: Railway

---

## 📂 Project Structure
backend/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── server.js


---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/SanskarVaibhav/team-task-manager.git
cd team-task-manager/backend

2️⃣ Install Dependencies
npm install

3️⃣ Setup Environment Variables

Create .env file:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

4️⃣ Run Server
npm run dev

🔑 API Endpoints
🔐 Auth
POST /api/auth/register
POST /api/auth/login

📁 Projects
POST /api/projects → Create project
GET /api/projects → Get user projects
POST /api/projects/:id/add-member → Add member

✅ Tasks
POST /api/tasks → Create task
GET /api/tasks → Get tasks
PUT /api/tasks/:id → Update task status
DELETE /api/tasks/:id → Delete task
GET /api/tasks/stats → Task statistics

🔐 Authorization Rules
Only project creator can create tasks
Only task creator can update/delete tasks
Users only see their own data