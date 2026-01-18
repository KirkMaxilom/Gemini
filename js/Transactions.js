// Transactions.js
export class Transaction {
    constructor(name, meta, amount) {
        this.name = name;
        this.meta = meta;
        this.amount = amount;
    }
    // Transaction-specific logic can be added here
}

export const recentTransactions = [
    new Transaction('Jasmine Rice', '2024-01-15 • 25kg', '₱1,250'),
    new Transaction('Dinorado Rice', '2024-01-15 • 32kg', '₱3,000'),
    new Transaction('Brown Rice', '2024-01-14 • 10kg', '₱650')
];
