import { createChannel } from './channel.interface'

export const CHANNELS = Object.freeze({
  NovoPedido: createChannel('novo_pedido'),
  NovoItemPedido: createChannel('novo_item_pedido'),
  ChecarInventarioComputador: createChannel('checar_inventario_computador'),
  ChecarInventarioSmartphone: createChannel('checar_inventario_smartphone'),
  StatusItemPedido: createChannel('status_item_pedido'),
  StatusPedido: createChannel('status_pedido')
})
