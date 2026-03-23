// src/aspects/AspectoTempo.js
class aspectoTempo {
    static aplicar(fn) {
        return async (...args) => {
            const inicio = Date.now();
            const resultado = await fn(...args);
            const duracao = Date.now() - inicio;
            
            console.log(`⏱️ [TIME] ${fn.name} levou ${duracao}ms`);
            return resultado;
        };
    }
}

module.exports = aspectoTempo;