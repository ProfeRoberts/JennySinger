const { test, expect } = require('@playwright/test');

class BankAccount {
	constructor(balance, owner) {
		this.balance = balance;
		this.owner = owner;
	}

	withdraw(amount) {
		if (amount <= 0) {
			throw new Error('Withdrawal amount must be positive!');
		}

		if (amount > this.balance) {
			throw new Error('Insufficient funds!');
		}

		this.balance -= amount;
	}

	deposit(deposited) {
		this.balance += deposited;
	}

	getBalance() {
		console.log(`Your balance is ${this.balance}`);
	}
}

test.describe('BankAccount withdrawals', () => {
	test('withdraws a standard amount', () => {
		const account = new BankAccount(100, 'Alex');
		account.withdraw(30);
		expect(account.balance).toBe(70);
	});

	test('prevents an overdraft and preserves the balance', () => {
		const account = new BankAccount(100, 'Alex');
		expect(() => account.withdraw(150)).toThrow('Insufficient funds!');
		expect(account.balance).toBe(100);
	});

	test('attempts to withdraw a negative amount (-50)', () => {
		const account = new BankAccount(100, 'Alex');
		expect(() => account.withdraw(-50)).toThrow(
        	'Withdrawal amount must be positive!'
    	);
		expect(account.balance).toBe(100);
	});
});
