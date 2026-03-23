class Conta {
    constructor(tipo, saldo, limite = 0) {
        this.tipo = tipo;
        this.saldo = saldo;
        this.limite = limite;
        this.historico = [];
        this.id = Date.now();
    }
    
    getSaldoDisponivel() {
        return this.saldo + this.limite;
    }
    
    sacar(valor) {
        if (this.getSaldoDisponivel() >= valor) {
            this.saldo -= valor;
            this.historico.push({
                tipo: 'saque',
                valor,
                data: new Date(),
                saldo: this.saldo
            });
            return { 
                sucesso: true, 
                mensagem: `✅ Saque de R$ ${valor} realizado`,
                saldo: this.saldo
            };
        }
        return { 
            sucesso: false, 
            mensagem: `❌ Saldo insuficiente. Disponível: R$ ${this.getSaldoDisponivel()}`,
            saldo: this.saldo
        };
    }
    
    extrato() {
        return {
            id: this.id,
            tipo: this.tipo,
            saldo: this.saldo,
            limite: this.limite,
            disponivel: this.getSaldoDisponivel(),
            historico: this.historico.slice(-10)
        };
    }
}

module.exports = Conta;
