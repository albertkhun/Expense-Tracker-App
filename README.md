# Expense Tracker — Full Stack MVP
 Expense Tracker built with **React Native (Expo)**, **Node.js + Express**, and **MongoDB**.

---

## 📁 Project Structure

```
expense-tracker/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Register, Login, GetMe
│   │   └── expenseController.js# CRUD for expenses
│   ├── middleware/
│   │   └── auth.js             # JWT protect middleware
│   ├── models/
│   │   ├── User.js             # User schema
│   │   └── Expense.js          # Expense schema
│   ├── routes/
│   │   ├── auth.js             # /auth routes
│   │   └── expenses.js         # /expenses routes
│   ├── .env.example
│   ├── package.json
│   └── server.js               # Entry point
│
└── frontend/
    ├── context/
    │   ├── AuthContext.js      # Auth state + JWT storage
    │   └── ExpenseContext.js   # Expense CRUD state
    ├── components/
    │   ├── Button.js           # Reusable button
    │   ├── Input.js            # Reusable input with icon
    │   └── ExpenseCard.js      # Expense list item
    ├── navigation/
    │   └── AppNavigator.js     # Auth flow + bottom tabs
    ├── screens/
    │   ├── LoginScreen.js
    │   ├── RegisterScreen.js
    │   ├── DashboardScreen.js  # Summary + recent
    │   ├── ExpenseListScreen.js
    │   ├── AddExpenseScreen.js # Add + Edit
    │   └── ProfileScreen.js   # User info + logout
    ├── services/
    │   └── api.js              # Axios instance + interceptors
    ├── utils/
    │   └── constants.js        # Colors, categories, spacing
    ├── App.js
    ├── app.json
    └── package.json
```

`





##  App Screens

| Screen | Description |
|--------|-------------|
| **Login** | Email/password login with validation |
| **Register** | Create account with name, email, password |
| **Dashboard** | Total amount, monthly total, category breakdown with progress bars, recent transactions |
| **Expenses** | Full list with edit/delete, pull-to-refresh |
| **Add/Edit** | Category picker with emoji icons, amount, date, notes |
| **Profile** | User info, stats, logout |

---

##  Tech Stack

| Layer | Tech |
|-------|------|
| Mobile Frontend | React Native + Expo |
| Navigation | React Navigation v6 |
| State | Context API |
| HTTP Client | Axios with interceptors |
| Storage | AsyncStorage (token) |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Tokens) |
| Password | bcryptjs |

---

##  Features

- ✅ JWT Auth with token persistence
- ✅ Auto-logout on token expiry
- ✅ Add / Edit / Delete expenses
- ✅ Category-wise summary with progress bars
- ✅ Monthly expense tracking
- ✅ Pull-to-refresh
- ✅ Empty states & error states with retry
- ✅ Form validation (frontend + backend)
- ✅ Responsive for phones and tablets
- ✅ SafeAreaView + KeyboardAvoidingView
- ✅ Category icons with colors

---
