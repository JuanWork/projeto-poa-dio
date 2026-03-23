// src/aspects/AspectoErro.js
class aspectoErro {
    static aplicar(fn) {
        return async (...args) => {
            try {
                return await fn(...args);
            } catch (erro) {
                console.error(`❌ [ERROR] ${fn.name} falhou:`, erro.message);
                return { 
                    sucesso: false, 
                    erro: erro.message,
                    mensagem: "Erro durante a execução"
                };
            }
        };
    }
}

module.exports = aspectoErro;