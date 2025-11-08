export abstract class DioAccount {
    private name: string
    private readonly accountNumber: number
    private balance: number = 0
    private status: boolean = true

    constructor(name: string, accountNumber: number) {
        this.name = name
        this.accountNumber = accountNumber
    }

    setName = (name: string): void => {
        this.name = name
        console.log('Nome alterado com sucesso');
    }

    getName = () => {
        console.log(`Nome: ${this.name}`);
    }

    deposit = (balance: number): void => {
        if (this.validateStatus()) {
            console.log('Valor depositado', this.balance += balance);
        }
    }

    withdraw = (sacar: number) => {
        if (this.validateStatus()) {
            if (this.balance > sacar) {
                console.log(`Voce tem na conta: ${this.balance - sacar}`);
                console.log('Voce sacou:', sacar);
            } else {
                console.log('Não a saldo o suficiente, saldo na conta:', this.balance);
            }
        }
    }

    protected addToBalance = (value: number): void => {
        this.balance += value
    }

    getBalance = (): number => {
        return this.balance
    }

    protected validateStatus = (): boolean => {
        if (this.status) {
            return this.status
        }

        throw new Error('Conta invalida')
    }
}