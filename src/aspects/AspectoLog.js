// src/aspects/AspectoLog.js
class aspectoLog {
    static aplicar(fn) {
        return async (...args) => {
            const timestamp = new Date().toLocaleTimeString();
            console.log(`📝 [LOG] ${fn.name} iniciou às ${timestamp}`);
            
            const resultado = await fn(...args);
            
            const fim = new Date().toLocaleTimeString();
            console.log(`✅ [LOG] ${fn.name} concluiu às ${fim}`);
            
            return resultado;
        };
    }
}

module.exports = aspectoLog;