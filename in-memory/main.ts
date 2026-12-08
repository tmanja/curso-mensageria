import { CHANNELS } from './channels'
import { createMessage } from './message'
import type { ItemPedido, Pedido } from './pedido.interface'
import './splitter'
import './router'
import './inventario-computador'
import './inventario-smartphone'
import './aggregator'

const item: ItemPedido = {
  id: 'C_001',
  nome: 'Monitor',
  precoUnitario: 1000,
  quantidade: 1,
}

const item2: ItemPedido = {
  id: 'S_002',
  nome: 'Celular',
  precoUnitario: 500,
  quantidade: 2,
}

const pedido: Pedido = {
  id: 'P_001',
  idCliente: 'C_001',
  itens: [item, item2],
}

const mensagem = createMessage({
  payload: pedido,
})

CHANNELS.NovoPedido.send(mensagem)
