// =====================================
// ATM SYSTEM
// =====================================

// Account Object
const account = {
    accountHolder: "Ajai",
    accountNumber: "1234567890",
    balance: 50000
};

// Transactions Array
let transactions = [
    "Deposit",
    "Withdraw",
    "Balance Check",
    "Mini Statement"
];

// User Input
let enteredPin = prompt("Enter ATM PIN");

// PIN Verification using Ternary Operator
let pinStatus = enteredPin === "1234"
    ? "Access Granted"
    : "Access Denied";

alert(pinStatus);

// Transaction Details
let depositAmount = 10000;
let withdrawAmount = 5000;

// Calculations
let balanceAfterDeposit = account.balance + depositAmount;
let balanceAfterWithdraw = balanceAfterDeposit - withdrawAmount;

// Confirm Transaction
let proceed = confirm("Do you want to continue ATM transaction?");

// Message using Ternary Operator
let message = proceed
    ? `Transaction Successful

Account Holder : ${account.accountHolder}
Account Number : ${account.accountNumber}

Deposit Amount : ${depositAmount}
Withdraw Amount: ${withdrawAmount}

Current Balance: ${balanceAfterWithdraw}`
    : "Transaction Cancelled";

alert(message);

// Console Output
console.log("ATM DETAILS");
console.log("----------------------");
console.log(`Account Holder : ${account.accountHolder}`);
console.log(`Account Number : ${account.accountNumber}`);
console.log(`Opening Balance: ${account.balance}`);

console.log("\nTRANSACTIONS");
console.log("----------------------");
console.log(`First Service  : ${transactions[0]}`);
console.log(`Second Service : ${transactions[1]}`);
console.log(`Last Service   : ${transactions[3]}`);
console.log(`Total Services : ${transactions.length}`);

console.log("\nBALANCE DETAILS");
console.log("----------------------");
console.log(`Deposit Amount : ${depositAmount}`);
console.log(`Withdraw Amount: ${withdrawAmount}`);
console.log(`Final Balance  : ${balanceAfterWithdraw}`);

// Relational Operators
console.log("\nCHECKS");
console.log("----------------------");
console.log(balanceAfterWithdraw > 0);     // true
console.log(balanceAfterWithdraw >= 1000); // true
console.log(balanceAfterWithdraw < 1000);  // false

// Logical Operators
console.log("\nLOGICAL CHECKS");
console.log("----------------------");
console.log(enteredPin === "1234" && proceed);
console.log(enteredPin === "1234" || proceed);