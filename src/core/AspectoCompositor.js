const AspectoValidacao = require('../aspects/AspectoValidacao');
const AspectoLog = require('../aspects/AspectoLog');
const AspectoTempo = require('../aspects/AspectoTempo');
const AspectoErro = require('../aspects/AspectoErro');

class AspectoCompositor {
    // Aplica uma lista de aspectos a uma função
    static aplicar(fn, aspectos = []) {
        let funcao = fn;
        for (const aspecto of aspectos) {
            if (aspecto && typeof aspecto.aplicar === 'function') {
                funcao = aspecto.aplicar(funcao);
            }
        }
        return funcao;
    }
    
    // Aplica aspectos na ordem inversa
    static aplicarReverso(fn, aspectos = []) {
        let funcao = fn;
        for (let i = aspectos.length - 1; i >= 0; i--) {
            const aspecto = aspectos[i];
            if (aspecto && typeof aspecto.aplicar === 'function') {
                funcao = aspecto.aplicar(funcao);
            }
        }
        return funcao;
    }
    
    // Conjunto padrão de aspectos (ordem recomendada)
    static padrao(fn) {
        // Cada aspecto deve receber uma função e retornar uma função
        // AspectoErro: trata erros
        // AspectoValidacao: valida (mas precisa de validador)
        // AspectoTempo: mede tempo
        // AspectoLog: registra log
        
        // Para demonstração, vamos usar apenas os aspectos que não precisam de validador
        const aspectos = [
            AspectoErro,
            AspectoTempo,
            AspectoLog
        ];
        
        return this.aplicar(fn, aspectos);
    }
    
    // Versão com validação customizada
    static comValidacao(fn, validador) {
        const aspectoValidacaoCustom = {
            aplicar: (func) => {
                return async (...args) => {
                    const valido = await validador(...args);
                    if (!valido) {
                        console.log(`❌ [VALIDACAO] Operação bloqueada`);
                        return { sucesso: false, mensagem: "Validação falhou" };
                    }
                    console.log(`✅ [VALIDACAO] Operação autorizada`);
                    return await func(...args);
                };
            }
        };
        
        const aspectos = [
            AspectoErro,
            aspectoValidacaoCustom,
            AspectoTempo,
            AspectoLog
        ];
        
        return this.aplicar(fn, aspectos);
    }
}

module.exports = AspectoCompositor;
