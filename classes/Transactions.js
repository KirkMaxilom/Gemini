// Transactions.js
export class Transaction {
    constructor(name, meta, amount) {
        this.name = name;
        this.meta = meta;
        this.amount = amount;
    }
    // Transaction-specific logic can be added here
}


export async function fetchTransactions() {
    try {
        const response = await fetch('api/get_transactions.php');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const responseText = await response.text();
        try {
            const data = JSON.parse(responseText);
            return data.map(
                t => new Transaction(t.name, t.meta, t.amount)
            );
        } catch (err) {
            console.error('Error parsing transactions JSON:', err);
            console.error('Received non-JSON response for transactions:', responseText);
            return [];
        }
    } catch (err) {
        console.error('Error fetching transactions:', err);
        return [];
    }
}
