import { DioAccount } from "./DioAccount";

export class CompanyAccount extends DioAccount {

    constructor(name: string, accountNumber: number){
        super(name, accountNumber)
    }

    getLoan = (valor: number) => {
        if(this.validateStatus()){
            this.addToBalance(valor)
            console.log(`Empréstimo de R$${valor} concedido com sucesso!`)
            console.log(`Saldo atual: R$${this.getBalance()}`)
        }else {
            console.log('Empréstimo negado: conta inválida.')
        }
    }
}