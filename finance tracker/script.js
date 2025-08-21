let income = 0;
let spending = 0;
let savings = 0;
let transactions = [];

function setIncome() {
    income = Number(document.getElementById("monthlyIncome").value);
    savings = income; // Initial savings is equal to income
    document.getElementById("income").innerText = income;
    document.getElementById("savings").innerText = savings;
    document.getElementById("monthlyIncome").value = "";
    
    // Add friendly message based on income amount
    let message = "";
    if (income > 50000) {
        message = "Wow! You're doing great! 🤑";
    } else if (income > 25000) {
        message = "Nice income! Keep it up! 👍";
    } else {
        message = "Every penny counts! You got this! 💪";
    }
    alert(message);
}

function updateSavingsPercentage() {
    if (income > 0) {
        const savingsPercent = (savings / income) * 100;
        let savingsEmoji = "";
        let message = "";
        
        if (savingsPercent >= 50) {
            savingsEmoji = "🤑 Amazing saver!";
        } else if (savingsPercent >= 30) {
            savingsEmoji = "😊 Good saving!";
        } else if (savingsPercent >= 20) {
            savingsEmoji = "🙂 Keep saving!";
        } else if (savingsPercent >= 10) {
            savingsEmoji = "😐 Could save more";
        } else {
            savingsEmoji = "😅 Time to save!";
        }
        
        document.getElementById("savings").innerText = `${savings} (${savingsPercent.toFixed(1)}%) ${savingsEmoji}`;
    }
}

function addExpense() {
    let desc = document.getElementById("desc").value;
    let amount = Number(document.getElementById("amount").value);
    let date = document.getElementById("expenseDate").value;

    if (desc === "" || amount === 0 || date === "") {
        alert("Oops! 😅 Please enter all details!");
        return;
    }

    transactions.push({ desc, amount: -amount, date });
    spending += amount;
    savings -= amount;

    let spendingMessage = "";
    if (amount > 1000) {
        spendingMessage = "Whoa! Big spender! 🎯";
    } else if (amount > 500) {
        spendingMessage = "Keeping track of expenses! 📊";
    } else {
        spendingMessage = "Smart spending! ✨";
    }
    alert(spendingMessage);

    // Update display
    document.getElementById("spending").innerText = spending;
    document.getElementById("savings").innerText = savings;
    document.getElementById("balance").innerText = income - spending;

    // Add to transaction history
    let listItem = document.createElement("li");
    listItem.textContent = `💳 ${desc}: ₹${amount} (${date}) 📉`;
    document.getElementById("transactions").appendChild(listItem);

    // Clear inputs
    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("expenseDate").value = "";
}
