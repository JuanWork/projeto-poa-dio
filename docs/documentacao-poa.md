# docs/01-conceitos-poa.md

# Orientação a Aspecto (POA) - Guia Completo

## 📚 O que é POA?

POA é um paradigma de programação que permite separar **preocupações transversais** 
da lógica principal do programa.

## 🎯 Problema que resolve

### Sem POA (código bagunçado)
```javascript
function sacar(conta, valor) {
    // LOG
    console.log("Iniciando saque");
    
    // VALIDAÇÃO
    if (conta.saldo < valor) {
        console.log("Saldo insuficiente");
        return false;
    }
    
    // LÓGICA PRINCIPAL
    conta.saldo -= valor;
    
    // LOG
    console.log("Saque concluído");
    return true;
}

// Aspectos separados
const withLog = (fn) => {...};
const withValidacao = (fn) => {...};

// Lógica pura
function sacar(conta, valor) {
    conta.saldo -= valor;
    return true;
}

// Aplicando aspectos
const sacarSeguro = withLog(withValidacao(sacar));

🔧 Conceitos Fundamentais

1. Joinpoint

Ponto onde o aspecto é aplicado (ex: função sacar)

2. Advice

O que fazer (validação, log, tempo)

3. Pointcut

Onde aplicar (em todas as operações)

4. Aspecto

Combinação de joinpoint + advice


## 🏁 **MENSAGEM DO ARQUITETO**

> *"Árvore plantada.  
>  Raízes profundas (models).  
>  Tronco forte (aspects).  
>  Galhos flexíveis (core).  
>  Frutos maduros (app).  
>  Agora, vamos REGAR.  
>  Cada etapa, um comando.  
>  Cada arquivo, um conceito.  
>  Cada linha, um aprendizado.  