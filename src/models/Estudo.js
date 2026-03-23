class Estudo {
    constructor(modulo, horasNecessarias, horasEstudadas = 0) {
        this.id = Date.now();
        this.modulo = modulo;
        this.horasNecessarias = horasNecessarias;
        this.horasEstudadas = horasEstudadas;
        this.sessoes = [];
    }
    
    getHorasDisponiveis() {
        return this.horasNecessarias - this.horasEstudadas;
    }
    
    getPercentual() {
        return (this.horasEstudadas / this.horasNecessarias) * 100;
    }
    
    estudar(horas) {
        if (this.getHorasDisponiveis() >= horas) {
            this.horasEstudadas += horas;
            this.sessoes.push({
                horas,
                data: new Date(),
                total: this.horasEstudadas
            });
            return {
                sucesso: true,
                mensagem: `✅ Estudo de ${horas}h registrado em ${this.modulo}`,
                progresso: this.getPercentual()
            };
        }
        return {
            sucesso: false,
            mensagem: `❌ Horas insuficientes. Disponível: ${this.getHorasDisponiveis()}h`,
            progresso: this.getPercentual()
        };
    }
    
    relatorio() {
        return {
            id: this.id,
            modulo: this.modulo,
            horasEstudadas: this.horasEstudadas,
            horasNecessarias: this.horasNecessarias,
            restante: this.getHorasDisponiveis(),
            percentual: this.getPercentual().toFixed(1),
            sessoes: this.sessoes.slice(-5)
        };
    }
}

module.exports = Estudo;
