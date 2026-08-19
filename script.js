let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];


// Form submit

document
    .getElementById("transactionForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let description =
            document.getElementById("description").value.trim();

        let amount =
            Number(document.getElementById("amount").value);

        let type =
            document.getElementById("type").value;

        let category =
            document.getElementById("category").value;

        let date =
            document.getElementById("date").value;


        // Validation

        if (description === "" || amount <= 0 || date === "") {
            alert("Please enter valid transaction details.");
            return;
        }


        // Create transaction

        let transaction = {

            id: Date.now(),

            description: description,

            amount: amount,

            type: type,

            category: category,

            date: date

        };


        transactions.push(transaction);


        saveTransactions();

        displayTransactions();

        updateSummary();


        // Clear form

        document.getElementById("transactionForm").reset();

});


// Save to Local Storage

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


// Display transactions

function displayTransactions() {

    let list =
        document.getElementById("transactionList");

    let filter =
        document.getElementById("filter").value;


    list.innerHTML = "";


    let filteredTransactions =
        transactions.filter(function(transaction) {

            if (filter === "all") {
                return true;
            }

            return transaction.category === filter;

        });


    if (filteredTransactions.length === 0) {

        list.innerHTML =
            "<p>No transactions found.</p>";

        return;
    }


    filteredTransactions.forEach(function(transaction) {

        let div =
            document.createElement("div");

        div.className = "transaction";


        let sign =
            transaction.type === "income"
            ? "+"
            : "-";


        let amountClass =
            transaction.type === "income"
            ? "income"
            : "expense";


        div.innerHTML = `

            <div class="transaction-info">

                <h3>${transaction.description}</h3>

                <p>
                    ${transaction.category}
                    | ${transaction.date}
                </p>

            </div>


            <strong class="${amountClass}">

                ${sign} ₹${transaction.amount}

            </strong>


            <div>

                <button
                    class="edit-btn"
                    onclick="editTransaction(${transaction.id})">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTransaction(${transaction.id})">
                    Delete
                </button>

            </div>

        `;


        list.appendChild(div);

    });

}


// Update summary

function updateSummary() {

    let totalIncome = 0;

    let totalExpense = 0;


    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {

            totalIncome += transaction.amount;

        } else {

            totalExpense += transaction.amount;

        }

    });


    let balance =
        totalIncome - totalExpense;


    document.getElementById("totalIncome")
        .textContent = totalIncome;

    document.getElementById("totalExpense")
        .textContent = totalExpense;

    document.getElementById("balance")
        .textContent = balance;

}


// Delete transaction

function deleteTransaction(id) {

    if (confirm("Are you sure you want to delete this transaction?")) {

        transactions =
            transactions.filter(function(transaction) {

                return transaction.id !== id;

            });


        saveTransactions();

        displayTransactions();

        updateSummary();

    }

}


// Edit transaction

function editTransaction(id) {

    let transaction =
        transactions.find(function(transaction) {

            return transaction.id === id;

        });


    let newDescription =
        prompt(
            "Enter new description:",
            transaction.description
        );


    if (
        newDescription !== null &&
        newDescription.trim() !== ""
    ) {

        transaction.description =
            newDescription.trim();


        saveTransactions();

        displayTransactions();

        updateSummary();

    }

}


// Initial display

displayTransactions();

updateSummary();