# 💰 Pocket — Expense Tracker

A simple, modern, and responsive personal finance dashboard that helps users manage their money by tracking income, expenses, and savings in one place.

Pocket makes it easier to understand spending habits, organize financial transactions, and keep track of your financial activity through a clean and intuitive interface.

## 📌 About the Project

Pocket is a personal expense tracking web application built with HTML, CSS, and vanilla JavaScript. It allows users to record their income and expenses, categorize transactions, and manage their financial records without needing an account or external database.

The application uses the browser's Local Storage to save transaction data, allowing information to remain available even after refreshing or reopening the browser.

## ✨ Features

- **Financial Overview:** View total income, total expenses, and net savings.
- **Add Transactions:** Easily record new income and expense transactions.
- **Edit Transactions:** Update existing transaction details.
- **Delete Transactions:** Remove transactions that are no longer needed.
- **Transaction Categories:** Organize financial activity into categories such as Salary, Food, Transport, Shopping, Bills, and more.
- **Search Transactions:** Quickly find transactions using their descriptions.
- **Date Tracking:** Keep track of when each transaction occurred.
- **Local Storage:** Automatically save transaction data in the browser.
- **Responsive Design:** Enjoy a consistent experience across desktop, tablet, and mobile devices.
- **Clean User Interface:** A modern dashboard with clear financial summaries and an organized transaction table.

## 🛠️ Technologies Used

- **HTML5** — Structures the application and its content.
- **CSS3** — Provides the styling, layout, responsiveness, and visual design.
- **JavaScript (Vanilla JS)** — Handles transaction management, calculations, searching, editing, and deleting.
- **Local Storage API** — Stores transaction information directly in the browser.
- **Google Fonts** — Uses DM Sans and Manrope typography.

## 📂 Project Structure

```text
pocket-expense-tracker/
│
├── index.html       # Main application structure
├── style.css        # Application styling and responsive layout
├── script.js        # Application functionality and logic
│
└── README.md        # Project documentation
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/abdirahmanafjar/pocket-expense-tracker.git
```

### 2. Navigate to the Project Directory

```bash
cd pocket-expense-tracker
```

### 3. Run the Application

Open the `index.html` file in your browser.

Alternatively, use the **Live Server** extension in Visual Studio Code for a better development experience.

## 💾 Data Storage

Pocket uses the browser's Local Storage API to store transaction records.

- Transactions are saved automatically when added or updated.
- Existing transactions are loaded when the application starts.
- Data remains available after refreshing the page.
- Clearing the browser's Local Storage or site data will permanently remove locally saved transactions.

**Note:** Transaction data is stored locally in the browser and is not synchronized across different devices or browsers.

## 📱 Responsive Design

The application is designed to work across different screen sizes:

- Desktop computers
- Tablets
- Mobile devices

The dashboard layout adjusts automatically to provide a comfortable user experience on smaller screens.

## 🔮 Future Improvements

Potential features for future versions include:

- [ ] Monthly and yearly financial reports.
- [ ] Interactive income and expense charts.
- [ ] Custom date-range filters.
- [ ] Export transactions to CSV or PDF.
- [x] Dark mode.
- [ ] Monthly spending budgets.
- [ ] Expense statistics and category breakdowns.
- [x] Cloud storage and user authentication.

## 🎯 Project Goals

The main goal of Pocket is to provide a straightforward way to manage personal finances while demonstrating practical frontend development skills, including:

- DOM manipulation.
- JavaScript event handling.
- Array methods and object management.
- CRUD operations (Create, Read, Update, Delete).
- Browser Local Storage.
- Responsive web design.
- Form validation and data handling.

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

If you have an idea for improving Pocket, feel free to fork the repository and submit a pull request.

## 📄 License

This project is open-source and available for personal and educational use.

---

**Built with ❤️ using HTML, CSS, and JavaScript.**
