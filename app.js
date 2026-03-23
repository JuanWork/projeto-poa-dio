// app.js - VERSÃO CORRIGIDA
const Conta = require('./src/models/Conta');
const Estudo = require('./src/models/Estudo');
const AspectoCompositor = require('./src/core/AspectoCompositor');
const AspectoValidacao = require('./src/aspects/AspectoValidacao');

async function main() {
    console.log("=".repeat(70));
    console.log("🏦 SISTEMA BANCÁRIO + PLATAFORMA DE ESTUDOS");
    console.log("🔧 Demonstração de Orientação a Aspecto (POA) em JavaScript");
    console.log("=".repeat(70));
    
    // =============================================
    // PARTE 1: SISTEMA BANCÁRIO
    // =============================================
    console.log("\n💰 PARTE 1: SISTEMA BANCÁRIO\n");
    
    const minhaConta = new Conta("corrente", 500, 200);  // ← nome diferente!
    console.log(`📋 Conta criada: ${minhaConta.tipo}`);
    console.log(`   Saldo: R$ ${minhaConta.saldo}`);
    console.log(`   Limite: R$ ${minhaConta.limite}`);
    console.log(`   Disponível: R$ ${minhaConta.getSaldoDisponivel()}\n`);
    
    const validadorSaque = (valor) => {
        const disponivel = minhaConta.getSaldoDisponivel();
        if (disponivel >= valor) {
            console.log(`✅ Validação: R$ ${valor} disponível`);
            return true;
        }
        console.log(`❌ Validação: R$ ${valor} indisponível (disponível: R$ ${disponivel})`);
        return false;
    };
    
    const sacarComValidacao = AspectoValidacao.aplicar(
        minhaConta.sacar.bind(minhaConta), 
        validadorSaque
    );
    
    console.log("🔹 Teste 1: Saque dentro do limite (R$ 600)");
    let resultado = await sacarComValidacao(600);
    console.log(resultado.mensagem);
    
    console.log("\n🔹 Teste 2: Saque fora do limite (R$ 200)");
    resultado = await sacarComValidacao(200);
    console.log(resultado.mensagem);
    
    // =============================================
    // PARTE 2: PLATAFORMA DE ESTUDOS
    // =============================================
    console.log("\n\n📚 PARTE 2: PLATAFORMA DE ESTUDOS\n");
    
    const meuEstudo = new Estudo("JavaScript Avançado", 40, 30);  // ← nome diferente!
    console.log(`📋 Curso: ${meuEstudo.modulo}`);
    console.log(`   Necessário: ${meuEstudo.horasNecessarias}h`);
    console.log(`   Estudado: ${meuEstudo.horasEstudadas}h`);
    console.log(`   Disponível: ${meuEstudo.getHorasDisponiveis()}h\n`);
    
    const validadorEstudo = (horas) => {
        const disponivel = meuEstudo.getHorasDisponiveis();
        if (disponivel >= horas) {
            console.log(`✅ Validação: ${horas}h disponíveis`);
            return true;
        }
        console.log(`❌ Validação: ${horas}h indisponíveis (restam ${disponivel}h)`);
        return false;
    };
    
    const estudarComValidacao = AspectoValidacao.aplicar(
        meuEstudo.estudar.bind(meuEstudo), 
        validadorEstudo
    );
    
    console.log("🔹 Teste 1: Estudar 5h (dentro do limite)");
    resultado = await estudarComValidacao(5);
    console.log(resultado.mensagem);
    if (resultado.progresso) console.log(`   Progresso: ${resultado.progresso.toFixed(1)}%`);
    
    console.log("\n🔹 Teste 2: Estudar 10h (fora do limite)");
    resultado = await estudarComValidacao(10);
    console.log(resultado.mensagem);
    
    // =============================================
    // PARTE 3: RELATÓRIOS FINAIS
    // =============================================
    console.log("\n\n📊 PARTE 3: RELATÓRIOS\n");
    
    console.log("🏦 Conta Corrente:");
    console.log(minhaConta.extrato());
    
    console.log("\n📚 Estudo JavaScript Avançado:");
    console.log(meuEstudo.relatorio());
    
    // =============================================
    // PARTE 4: DEMONSTRAÇÃO DO COMPOSITOR
    // =============================================
    console.log("\n\n🔧 PARTE 4: DEMONSTRAÇÃO DO COMPOSITOR DE ASPECTOS\n");
    
    const funcaoTeste = async (nome) => {
        console.log(`🎯 Executando função: ${nome}`);
        return `Resultado: ${nome}`;
    };
    
    const funcaoCompleta = AspectoCompositor.padrao(funcaoTeste);
    
    console.log("🔹 Teste com todos os aspectos:");
    const resultadoFinal = await funcaoCompleta("Demonstração POA");
    console.log(resultadoFinal);
    
    console.log("\n" + "=".repeat(70));
    console.log("✅ DEMONSTRAÇÃO CONCLUÍDA COM SUCESSO!");
    console.log("=".repeat(70));
}

main().catch(console.error);