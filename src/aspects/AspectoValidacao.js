// src/aspects/AspectoValidacao.js
class aspectoValidacao {
    static aplicar(fn, validador) {
        return async (...args) => {
            const valido = await validador(...args);
            
            if (!valido) {
                console.log(`❌ [VALIDACAO] Operação bloqueada: ${fn.name}`);
                return { 
                    sucesso: false, 
                    erro: "VALIDACAO_FALHOU",
                    mensagem: "Recurso insuficiente para a operação"
                };
            }
            
            console.log(`✅ [VALIDACAO] Operação autorizada: ${fn.name}`);
            return await fn(...args);
        };
    }
}

module.exports = aspectoValidacao;