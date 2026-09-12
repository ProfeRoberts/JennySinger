class BankAccount{
    constructor(float balance, string owner){
        this.balance = balance;
        this.owner = owner;
    }
    withdraw(amount) {
        // BUG: Does not check for negative amounts!
        if (amount > this.balance) {
            throw new Error("Insufficient funds!");
        }
        this.balance -= amount;
    }
    deposit(deposited){
        this.balance += deposited; 
    }
    getBalance(){
        console.log(`Your balance is ${this.balance}`);
    }
}
