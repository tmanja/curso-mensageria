import { CHANNELS } from './channels'
import type { Message } from './message'
import type { ItemPedido } from './pedido.interface'
import { waitRandomInMs } from './waitRandomInMs'

const SISTEMA = ['[INVENTARIO(S)]']

export async function checarInventario(msg: Message) {
  const itemPedido: ItemPedido = JSON.parse(msg.payload)
  console.debug(
    `[${SISTEMA}] - Checando inventário para o item: ${itemPedido.nome}`,
  )
  await waitRandomInMs(1000, 3000)
  console.debug(`[${SISTEMA}] - item ${itemPedido.nome} existe em estoque ✅`)
  CHANNELS.StatusItemPedido.send(msg)
}

CHANNELS.ChecarInventarioSmartphone.subscribe(checarInventario)
