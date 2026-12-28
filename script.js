/* =========================================
   FINBANK BANKING & FINTECH APPLICATION
========================================= */


/* ================= DATA ================= */

let balance = Number(localStorage.getItem("balance")) || 50000;

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [

    {
        name: "Salary Credit",
        type: "credit",
        amount: 25000,
        date: new Date().toLocaleDateString()
    },

    {
        name: "Shopping",
        type: "debit",
        amount: 2500,
        date: new Date().toLocaleDateString()
    },

    {
        name: "Electricity Bill",
        type: "debit",
        amount: 1200,
        date: new Date().toLocaleDateString()
    }

];


let userName =
    localStorage.getItem("userName") || "SangeethaSingaravelu";


/* ================= LOGIN ================= */

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const user =
        document.getElementById("loginUser").value.trim();

    const password =
        document.getElementById("loginPassword").value.trim();


    if (user === "Author" && password === "2425") {

        localStorage.setItem("loggedIn", "true");

        document.getElementById("loginPage")
            .classList.add("hidden");

        document.getElementById("app")
            .classList.remove("hidden");

        updateUI();

    }

    else {

        alert("❌ Invalid User ID or Password\n\nDemo:\nUser ID: Author\nPassword: 2425");

    }

});


/* ================= AUTO LOGIN ================= */

window.addEventListener("load", function() {

    const loggedIn =
        localStorage.getItem("loggedIn");

    if (loggedIn === "true") {

        document.getElementById("loginPage")
            .classList.add("hidden");

        document.getElementById("app")
            .classList.remove("hidden");

        updateUI();

    }

});


/* ================= NAVIGATION ================= */

const navButtons =
    document.querySelectorAll(".nav-btn");


navButtons.forEach(button => {

    button.addEventListener("click", function() {

        const page =
            this.getAttribute("data-page");

        showPage(page);

    });

});


function showPage(pageName) {

    document
        .querySelectorAll(".page")
        .forEach(page => {

            page.classList.remove("active-page");

        });


    const selectedPage =
        document.getElementById(pageName);

    if (selectedPage) {

        selectedPage.classList.add("active-page");

    }


    navButtons.forEach(button => {

        button.classList.remove("active");

        if (
            button.getAttribute("data-page")
            === pageName
        ) {

            button.classList.add("active");

        }

    });


    const titles = {

        dashboard: "Dashboard",
        transfer: "Money Transfer",
        upi: "UPI / QR Pay",
        transactions: "Transactions",
        cards: "My Cards",
        loan: "Loans",
        credit: "Credit Score",
        bills: "Bills & Recharge",
        savings: "Savings Goal",
        profile: "My Profile",
        security: "Security",
        help: "Help & Support"

    };


    document.getElementById("pageTitle")
        .textContent =
        titles[pageName] || "FinBank";

}


/* ================= UPDATE UI ================= */

function updateUI() {

    document.getElementById("balance")
        .textContent =
        "₹" + balance.toLocaleString("en-IN");


    document.getElementById("welcomeName")
        .textContent = userName;


    document.getElementById("sideUser")
        .textContent = userName;


    document.getElementById("topUser")
        .textContent = userName;


    document.getElementById("profileUser")
        .textContent = "admin";


    calculateIncomeExpense();

    displayRecentTransactions();

    displayAllTransactions();

    drawChart();

    document.getElementById("dateText")
        .textContent =
        new Date().toLocaleDateString(
            "en-IN",
            {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            }
        );

}


/* ================= INCOME EXPENSE ================= */

function calculateIncomeExpense() {

    let income = 0;
    let expense = 0;


    transactions.forEach(transaction => {

        if (transaction.type === "credit") {

            income += Number(transaction.amount);

        }

        else {

            expense += Number(transaction.amount);

        }

    });


    document.getElementById("income")
        .textContent =
        "₹" + income.toLocaleString("en-IN");


    document.getElementById("expense")
        .textContent =
        "₹" + expense.toLocaleString("en-IN");

}


/* ================= TRANSFER ================= */

function transferMoney() {

    const beneficiary =
        document.getElementById("beneficiary")
            .value.trim();

    const account =
        document.getElementById("accountNumber")
            .value.trim();

    const ifsc =
        document.getElementById("ifsc")
            .value.trim();

    const amount =
        Number(
            document.getElementById("transferAmount")
                .value
        );


    if (!beneficiary || !account || !ifsc || !amount) {

        alert("⚠️ Please fill all details.");

        return;

    }


    if (account.length < 6) {

        alert("❌ Enter a valid account number.");

        return;

    }


    if (ifsc.length < 8) {

        alert("❌ Enter a valid IFSC code.");

        return;

    }


    if (amount <= 0) {

        alert("❌ Enter a valid amount.");

        return;

    }


    if (amount > balance) {

        alert("❌ Insufficient balance.");

        return;

    }


    balance -= amount;


    transactions.unshift({

        name: "Transfer to " + beneficiary,

        type: "debit",

        amount: amount,

        date: new Date().toLocaleDateString()

    });


    saveData();

    updateUI();


    alert(
        "✅ Transfer Successful!\n\n" +
        "Beneficiary: " + beneficiary +
        "\nAmount: ₹" + amount.toLocaleString("en-IN") +
        "\nIFSC: " + ifsc
    );


    document.getElementById("beneficiary").value = "";
    document.getElementById("accountNumber").value = "";
    document.getElementById("ifsc").value = "";
    document.getElementById("transferAmount").value = "";

}


/* ================= UPI ================= */

function upiPayment() {

    const upi =
        document.getElementById("upiId")
            .value.trim();

    const amount =
        Number(
            document.getElementById("upiAmount")
                .value
        );


    if (!upi || !amount) {

        alert("⚠️ Enter UPI ID and amount.");

        return;

    }


    if (!upi.includes("@")) {

        alert("❌ Enter a valid UPI ID.");

        return;

    }


    if (amount > balance) {

        alert("❌ Insufficient balance.");

        return;

    }


    balance -= amount;


    transactions.unshift({

        name: "UPI Payment - " + upi,

        type: "debit",

        amount: amount,

        date: new Date().toLocaleDateString()

    });


    saveData();

    updateUI();


    alert(
        "✅ UPI Payment Successful!\n\n" +
        "Paid: ₹" +
        amount.toLocaleString("en-IN")
    );


    document.getElementById("upiId").value = "";
    document.getElementById("upiAmount").value = "";

}


/* ================= ADD MONEY ================= */

function addMoney() {

    const amount =
        Number(
            prompt("Enter amount to add:")
        );


    if (!amount || amount <= 0) {

        alert("❌ Invalid amount.");

        return;

    }


    balance += amount;


    transactions.unshift({

        name: "Money Added",

        type: "credit",

        amount: amount,

        date: new Date().toLocaleDateString()

    });


    saveData();

    updateUI();


    alert(
        "✅ ₹" +
        amount.toLocaleString("en-IN") +
        " added successfully!"
    );

}


/* ================= TRANSACTIONS ================= */

function transactionHTML(transaction) {

    return `

        <div class="transaction">

            <div class="transaction-info">

                <div class="transaction-icon">

                    ${
                        transaction.type === "credit"
                        ? "💰"
                        : "💸"
                    }

                </div>

                <div>

                    <b>${transaction.name}</b>

                    <small>${transaction.date}</small>

                </div>

            </div>

            <div class="${
                transaction.type === "credit"
                ? "credit"
                : "debit"
            }">

                ${
                    transaction.type === "credit"
                    ? "+"
                    : "-"
                }

                ₹${Number(transaction.amount)
                    .toLocaleString("en-IN")}

            </div>

        </div>

    `;

}


function displayRecentTransactions() {

    const container =
        document.getElementById(
            "recentTransactions"
        );


    container.innerHTML =
        transactions
            .slice(0, 5)
            .map(transactionHTML)
            .join("");

}


function displayAllTransactions() {

    const container =
        document.getElementById(
            "allTransactions"
        );


    container.innerHTML =
        transactions
            .map(transactionHTML)
            .join("");

}


/* ================= SAVE DATA ================= */

function saveData() {

    localStorage.setItem(
        "balance",
        balance
    );


    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


/* ================= EMI ================= */

function calculateEMI() {

    const principal =
        Number(
            document.getElementById("emiPrincipal")
                .value
        );

    const annualRate =
        Number(
            document.getElementById("emiRate")
                .value
        );

    const years =
        Number(
            document.getElementById("emiYears")
                .value
        );


    if (!principal || !annualRate || !years) {

        alert("Enter all EMI details.");

        return;

    }


    const monthlyRate =
        annualRate / 12 / 100;

    const months =
        years * 12;


    const emi =
        (
            principal *
            monthlyRate *
            Math.pow(
                1 + monthlyRate,
                months
            )
        )
        /
        (
            Math.pow(
                1 + monthlyRate,
                months
            ) - 1
        );


    document.getElementById("emiResult")
        .innerHTML =

        "💰 Monthly EMI: ₹" +
        Math.round(emi).toLocaleString("en-IN");

}


/* ================= LOAN ================= */

function checkLoan() {

    const income =
        Number(
            document.getElementById("monthlyIncome")
                .value
        );

    const loan =
        Number(
            document.getElementById("requestedLoan")
                .value
        );


    const result =
        document.getElementById("loanResult");


    if (!income || !loan) {

        result.innerHTML =
            "⚠️ Enter income and loan amount.";

        return;

    }


    const creditScore = 750;


    if (
        creditScore >= 700 &&
        income >= 20000 &&
        loan <= income * 20
    ) {

        result.innerHTML =
            "✅ Loan Eligible!<br>" +
            "Your application can proceed.";

    }

    else {

        result.innerHTML =
            "❌ Loan Not Eligible.<br>" +
            "Improve your credit score or financial profile.";

    }

}


/* ================= BILL PAYMENT ================= */

function billPay(type) {

    const amount =
        Number(
            prompt(
                "Enter " +
                type +
                " amount:"
            )
        );


    if (!amount || amount <= 0) {

        return;

    }


    if (amount > balance) {

        alert("❌ Insufficient balance.");

        return;

    }


    balance -= amount;


    transactions.unshift({

        name: type,

        type: "debit",

        amount: amount,

        date: new Date().toLocaleDateString()

    });


    saveData();

    updateUI();


    alert(
        "✅ " +
        type +
        " paid successfully!"
    );

}


/* ================= SAVINGS ================= */

function createGoal() {

    const name =
        document.getElementById("goalName")
            .value;

    const target =
        Number(
            document.getElementById("goalAmount")
                .value
        );

    const saved =
        Number(
            document.getElementById("savedAmount")
                .value
        );


    if (!name || !target || saved < 0) {

        alert("Enter valid goal details.");

        return;

    }


    const percentage =
        Math.min(
            100,
            Math.round(
                (saved / target) * 100
            )
        );


    document.getElementById("goalResult")
        .innerHTML =

        "🎯 " + name +
        "<br><br>" +

        "Target: ₹" +
        target.toLocaleString("en-IN") +

        "<br>Saved: ₹" +
        saved.toLocaleString("en-IN") +

        "<br>Progress: " +
        percentage +
        "%";

}


/* ================= CARD ================= */

function toggleCard() {

    const status =
        document.getElementById("cardStatus");

    const button =
        document.getElementById("cardToggle");


    if (status.textContent === "Active") {

        status.textContent = "Frozen";

        button.textContent =
            "Unfreeze Card";

        alert("🔒 Card Frozen");

    }

    else {

        status.textContent = "Online";

        button.textContent =
            "DeActivated";

        alert("🔓 Card Activated");

    }

}


/* ================= SECURITY ================= */

function toggleSecurity(button) {

    button.textContent = "Enabled";

    button.style.background =
        "#dff7e8";

    button.style.color =
        "#168a45";

    alert(
        "🔐 Two-Factor Authentication Enabled"
    );

}


/* ================= NOTIFICATION ================= */

document
    .getElementById("notificationBtn")
    .addEventListener("click", function() {

        document
            .getElementById("notificationPanel")
            .classList.toggle("show");

    });


/* ================= LOGOUT ================= */

document
    .getElementById("logoutBtn")
    .addEventListener("click", function() {

        const confirmLogout =
            confirm(
                "Are you sure you want to logout?"
            );


        if (confirmLogout) {

            localStorage.removeItem("loggedIn");

            location.reload();

        }

    });


/* ================= DOWNLOAD STATEMENT ================= */

function downloadStatement() {

    let statement =
        "FINBANK TRANSACTION STATEMENT\n";

    statement +=
        "==============================\n\n";


    transactions.forEach(transaction => {

        statement +=
            transaction.date +
            " | " +
            transaction.name +
            " | " +
            transaction.type +
            " | ₹" +
            transaction.amount +
            "\n";

    });


    statement +=
        "\nCurrent Balance: ₹" +
        balance;


    const blob =
        new Blob(
            [statement],
            { type: "text/plain" }
        );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");

    link.href = url;

    link.download =
        "FinBank_Statement.txt";

    link.click();


    URL.revokeObjectURL(url);

}


/* ================= CHART ================= */

let expenseChart;


function drawChart() {

    const canvas =
        document.getElementById(
            "expenseChart"
        );


    if (!canvas) return;


    if (expenseChart) {

        expenseChart.destroy();

    }


    expenseChart =
        new Chart(canvas, {

            type: "doughnut",

            data: {

                labels: [
                    "Shopping",
                    "Bills",
                    "UPI",
                    "Other"
                ],

                datasets: [

                    {

                        data: [
                            2500,
                            1200,
                            1800,
                            900
                        ]

                    }

                ]

            },

            options: {

                responsive: true,

                plugins: {

                    legend: {

                        position: "bottom"

                    }

                }

            }

        });

}


/* ================= INITIALIZE ================= */

updateUI();