import { DioAccount } from "./DioAccount"

export class PremiumAccount extends DioAccount {
  constructor(name: string, accountNumber: number) {
    super(name, accountNumber)
  }

  deposit = (valor: number): void => {
    if (this.validateStatus()) {
      const valorComBonus = valor + 10
      this.addToBalance(valorComBonus)
      console.log(`Depósito com bônus realizado! Valor total: R$${valorComBonus}`)
      console.log(`Saldo atual: R$${this.getBalance()}`)
    } else {
      console.log('Depósito negado: conta inválida.')
    }
  }
}
