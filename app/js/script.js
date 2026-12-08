document.addEventListener("DOMContentLoaded", function () {
  //DOM ELEMENTS
  const transactionForm = document.getElementById("transactionForm");
  const transactionList = document.getElementById("transaction-list");
  const emptyState = document.getElementById("empty-state");
  const searchInput = document.getElementById("searchInput");
  const cancelBtn = document.getElementById("cancel-btn");
  const addBtn = document.getElementById("add-transaction-btn");
  const editBtn = document.querySelector(".edit-btn");
  const username = document.getElementById("username");
  const logoutBtn = document.getElementById("logoutBtn");
  let isEditId = null;

  //SUMMARY ELEMENTS
  const balance = document.getElementById("balance");
  const expense = document.getElementById("expense");
  const income = document.getElementById("income");

  const balanceCents = document.getElementById("balance-cents");
  const incomeCents = document.getElementById("income-cents");
  const expenseCents = document.getElementById("expense-cents");

  //FORM ELEMENTS
  const transForm = document.getElementById("transForm");
  const transactionType = document.getElementById("transaction-type");
  const transactionDescription = document.getElementById("description");
  const transactionAmount = document.getElementById("amount");
  const transactionCategory = document.getElementById("category");
  const transactionDate = document.getElementById("date");

  //display username
  // DISPLAY USER FIRSTNAME

  // DISPLAY USER FIRSTNAME

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const hour = new Date().getHours;

  function greetingUser() {
    if (!loggedInUser) {
      window.location.href = "/app/login/index.html";
      return;
    }

    if (hour < 12) {
      username.textContent = `Good Morning, ${loggedInUser.firstname}`;
    } else {
      username.textContent = `Good Afternoon, ${loggedInUser.firstname}`;
    }
  }
  greetingUser();

  //logout button
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("loggedInUser");
    window.location.href = "/app/login/index.html";
  });

  //THEME TOGGLE
  const themetoggle = document.getElementById("themeToggle");
  const themeIcon = themetoggle.querySelector("i");

  //global var -> STORAGE
  const transactions = [];

  //CATEGORIES
  const categories = {
    Income: ["Salary", "Business", "Investment"],
    Expense: ["food", "Transport", "Entertaiment", "Utilities", "Healthcare"],
  };

  //initialization function
  function init() {
    renderCategories();
    transactionType.addEventListener("change", renderCategories); //change the selection

    const savedData = localStorage.getItem("transactions");
    if (savedData) {
      transactions.push(...JSON.parse(savedData));
    }
    renderTransactions();

    searchInput.addEventListener("input", (e) =>
      renderTransactions(e.target.value),
    );

    updateSummary();
  }
  init();

  function renderCategories() {
    const type = transactionType.value;
    transactionCategory.innerHTML = categories[type]
      .map((cat) => `<option value="${cat}">${cat}</option>`)
      .join(""); //join('') -> it addes spaces btwn the options
  }

  //theme toggle.

  themetoggle.addEventListener("click", function () {
    const currentTheme = document.documentElement.dataset.theme;
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = newTheme;

    localStorage.setItem("theme", newTheme);

    if (newTheme === "dark") {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
    } else {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
    }
  });

  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.dataset.theme = savedTheme;
  if (savedTheme === "dark") {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }

  //submit function
  transForm.addEventListener("submit", function submitHandle(e) {
    e.preventDefault();

    const transaction = {
      id: isEditId || Date.now(),
      type: transactionType.value,
      description: transactionDescription.value,
      amount: Number(transactionAmount.value),
      category: transactionCategory.value,
      date: transactionDate.value,
    };

    if (isEditId) {
      const index = transactions.findIndex((t) => t.id === isEditId);

      if (index !== -1) {
        transactions[index] = transaction;
      }
    } else {
      transactions.push(transaction); // insert info to the object
    }

    saveTransactions(); //save to the loclStorage
    renderTransactions(); //update the transactions
    transForm.reset(); //reset the form
    isEditId = null;
  });

  //save transaction into the LocalStorage
  function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }

  //reteive data from localStorage
  function renderTransactions(search = ``) {
    const filteredTransactions = search
      ? transactions.filter((trans) =>
          trans.description.toLowerCase().includes(search.toLowerCase()),
        )
      : transactions;

    if (filteredTransactions.length === 0) {
      emptyState.style.display = "block";
      transactionList.innerHTML = "";
    } else {
      emptyState.style.display = "none";
    }

    transactionList.innerHTML = filteredTransactions
      .map((t) => {
        const badgeClass =
          t.type === "Income" ? "income-badge" : "expense-badge";
        return `<tr>
        <td>${t.date}</td>
        <td>
        <span class="${badgeClass}">${t.type}</span>
        </td>
        <td>${t.category}</td>
        <td>${t.amount.toFixed(2)}</td>
        <td>${t.description}</td> 
        <td>
        <button class="action-btn edit-btn" data-id="${t.id}">Edit</button>
        <button class="action-btn delete-btn" data-id="${t.id}">Delete</button>
        </td>
        </tr>`;
      })
      .join("");
    updateSummary();

    //edite btn
    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", (e) =>
        editTransaction(Number(btn.dataset.id)),
      );
    });

    //deletebtn
    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () =>
        deleteTransaction(Number(btn.dataset.id)),
      );
    });
  }

  //cancelBnt
  cancelBtn.addEventListener("click", function () {
    transForm.reset();
  });

  //editBTN
  function editTransaction(id) {
    const transaction = transactions.find((t) => t.id === id);

    if (transaction) {
      transactionType.value = transaction.type;
      transactionDescription.value = transaction.description;
      transactionAmount.value = transaction.amount;
      renderCategories();
      transactionCategory.value = transaction.category;
      transactionDate.value = transaction.date;
      isEditId = id;
      updateSummary();
    }
  }

  function deleteTransaction(id) {
    const delTransaction = transactions.findIndex((t) => t.id === id);

    if (delTransaction !== -1) {
      const userConfirmed = confirm(
        "Are you sure you want to delete this transaction?",
      );

      if (!userConfirmed) {
        return;
      }

      transactions.splice(delTransaction, 1);
      saveTransactions();
      renderTransactions();
      updateSummary();
    }
  }

  //update summary
  function updateSummary() {
    const totalIncome = transactions
      .filter((t) => t.type === "Income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter((t) => t.type === "Expense")
      .reduce((dif, t) => dif + t.amount, 0);

    const totalBalance = totalIncome - totalExpense;

    formatSummary(totalIncome, income, incomeCents);
    formatSummary(totalExpense, expense, expenseCents);
    formatSummary(totalBalance, balance, balanceCents);
  }

  //cents function
  function formatSummary(amount, element, centsElement) {
    const [dollars, cents] = Math.abs(amount).toFixed(2).split(".");

    element.textContent = `$${amount < 0 ? "" : ""}${dollars}`;
    centsElement.textContent = `.${cents}`;
  }
});
