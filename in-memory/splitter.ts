import { CHANNELS } from './channels'
import { createMessage, type Message } from './message'
import type { Pedido } from './pedido.interface'

export interface CabecalhoItemPedido {
  idPedido: string,
  totalItens: number
}

export function splitter(msg: Message) {
  const pedido: Pedido = JSON.parse(msg.payload)
  console.debug('[Splitter] Pedido Recebido: %o', pedido)

  for (const ItemPedido of pedido.itens) {
    const novoItemPedidoMsg = createMessage({
      payload: ItemPedido,
      header: {
        idPedido: pedido.id,
        totalItens: pedido.itens.length
      },
    })
    CHANNELS.NovoItemPedido.send(novoItemPedidoMsg)
  }
}

CHANNELS.NovoPedido.subscribe(splitter)
