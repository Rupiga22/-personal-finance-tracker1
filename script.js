let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

function addTransaction() {

    const description = document.getElementById("description").value.trim();

    const amount = Number(document.getElementById("amount").value);

    const type = document.getElementById("type").value;

    if (description === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount!");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    updateDashboard();
}

function updateDashboard() {

    let income = 0;
    let expense = 0;

    const history = document.getElementById("history");

    history.innerHTML = "";

    transactions.forEach(function(item) {

        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

        const li = document.createElement("li");

        li.style.padding = "12px";
        li.style.borderBottom = "1px solid #ddd";

        li.textContent =
            item.description + " - " +
            (item.type === "income" ? "+" : "-") +
            "₹" + item.amount.toFixed(2);

        history.appendChild(li);
    });

    const balance = income - expense;

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);

    document.getElementById("income").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("expense").textContent =
        "₹" + expense.toFixed(2);
}

updateDashboard();
