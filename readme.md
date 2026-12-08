# 📦 Order Processing — Enterprise Integration Patterns (EIP)

Implementação prática dos principais padrões de **Enterprise Integration Patterns (EIP)** utilizando **Node.js** e **TypeScript**, simulando um fluxo assíncrono e orientado a eventos para validação de estoque e consolidação de pedidos.

---

## 🏗️ Arquitetura e Fluxo de Mensagens

O sistema processa um pedido composto por múltiplos itens de categorias distintas (Computadores e Smartphones), dividindo, roteando e reagrupando as mensagens de forma desacoplada por meio de canais de eventos (`EventEmitter`).

```text
[NovoPedido]
     │
     ▼
┌──────────┐
│ Splitter │ ──► Quebra o pedido em mensagens individuais por item
└──────────┘
     │
     ▼
[NovoItemPedido]
     │
     ▼
┌──────────┐
│  Router  │ ──► Content-Based Router (roteia pelo prefixo do ID)
└──────────┘
   │      │
   │      └─────────────────────────────┐
   ▼ (ID: C_*)                          ▼ (ID: S_*)
[ChecarInventarioComputador]    [ChecarInventarioSmartphone]
   │                                    │
   ▼                                    ▼
┌──────────────────────┐        ┌──────────────────────┐
│ Inventário Computador│        │ Inventário Smartphone│
└──────────────────────┘        └──────────────────────┘
   │                                    │
   └──────────────────┬─────────────────┘
                      ▼
             [StatusItemPedido]
                      │
                      ▼
             ┌────────────┐
             │ Aggregator │ ──► Reagrupa os itens pelo idPedido
             └────────────┘
                      │
                      ▼
               [StatusPedido]
```

---

## 🧩 Padrões Implementados

* **Message Channel (`channel.interface.ts` / `channels.ts`):** Canais isolados baseados no `EventEmitter` nativo do Node.js para comunicação assíncrona via *Publish/Subscribe*.
* **Message (`message.ts`):** Estrutura padronizada de envelope contendo `id` (UUID), `header` (metadados de correlação como `idPedido` e `totalItens`) e `payload`.
* **Splitter (`splitter.ts`):** Recebe um pedido completo (`Pedido`) e o divide em mensagens individuais para cada `ItemPedido`, anexando metadados de rastreamento no cabeçalho.
* **Content-Based Router (`router.ts`):** Inspeciona o prefixo do identificador do item (`C_` para computadores, `S_` para smartphones) e direciona a mensagem para o canal de inventário correspondente.
* **Service Activators (`inventario-computador.ts` / `inventario-smartphone.ts`):** Serviços independentes que simulam a verificação assíncrona de estoque com latência variável.
* **Aggregator (`aggregator.ts`):** Mantém estado em memória (`Map`) correlacionando as respostas individuais pelo `idPedido` até que todos os itens (`totalItens`) sejam verificados, emitindo o status final consolidado do pedido.

---

## 📂 Estrutura de Arquivos

```text
src/
├── aggregator.ts               # Consolida o status final do pedido após validar todos os itens
├── channel.interface.ts        # Abstração do canal de mensageria usando EventEmitter
├── channels.ts                 # Definição centralizada dos canais do sistema
├── inventario-computador.ts    # Worker de validação de estoque de computadores
├── inventario-smartphone.ts    # Worker de validação de estoque de smartphones
├── main.ts                     # Ponto de entrada e disparo de pedido de exemplo
├── message.ts                  # Fábrica e tipagem do envelope de mensagem
├── pedido.interface.ts         # Interfaces de domínio (Pedido e ItemPedido)
├── router.ts                   # Roteador baseado no conteúdo da mensagem
└── splitter.ts                 # Divisor de pedido em mensagens por item
```

---

## 🚀 Como Executar

### Pré-requisitos
* **Node.js** (v18+ recomendado, devido ao uso nativo de `crypto.randomUUID()` e suporte a TypeScript/ESM)

### Instalação e Execução

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   cd seu-repositorio
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Execute a aplicação:**
   ```bash
   npx tsx src/main.ts
   ```
   *(Ou utilize `ts-node` / script configurado no seu `package.json`.)*

---

## 🛠️ Tecnologias Utilizadas

* **TypeScript**
* **Node.js** (`node:events`, `crypto`)