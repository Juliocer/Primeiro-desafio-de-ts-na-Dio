import { CompanyAccount } from './class/CompanyAccount';
import { PeopleAccount } from './class/PeopleAccount';
import { PremiumAccount } from './class/PremiumAccount';


const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Julio', 10)
console.log(peopleAccount.deposit(150));
console.log(peopleAccount.withdraw(50));

console.log('                                                                          ');

const companyAccount = new CompanyAccount('Empresa XPTO', 1010)
companyAccount.deposit(1000)
console.log('Saldo antes do empréstimo:', companyAccount.getBalance())
companyAccount.getLoan(5000)
console.log('Saldo depois do empréstimo:', companyAccount.getBalance())


console.log('                                                                           ');

const premiumAccount = new PremiumAccount('Conta Premium', 3030)
premiumAccount.deposit(100)





/*
class Admin extends Account {
    balance: number
    constructor(name: string, accountNumber: number){
        super(name, accountNumber)
        this.balance = 20
    }
    getBalance = () => {
        console.log(this.balance);
    }
}
*/

/*
class User {
    name: string = 'julio'
    age: number = 23

    constructor(name: string, age: number){
        this.name = name
        this.age = age
    }

    showName = () => {
        console.log(` Name: ${this.name}, Idade: ${this.age}`);
    }
}

const user: User = new User('cesar', 23)
user.showName()

const user1: User = new User('Franco', 20)
user1.showName()
*/