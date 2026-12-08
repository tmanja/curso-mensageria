import { CHANNELS } from './channels'
import { createMessage, type Message } from './message'

export function router(msg: Message) {
  const itemPedido = JSON.parse(msg.payload)
  const tipoInventario = itemPedido.id.startsWith('C')
    ? 'computador'
    : 'smartphone'

  const jobChecarInventario = createMessage({
    payload: itemPedido,
    header: msg.header,
  })
  if (tipoInventario === 'computador') {
    CHANNELS.ChecarInventarioComputador.send(jobChecarInventario)
  } else {
    CHANNELS.ChecarInventarioSmartphone.send(jobChecarInventario)
  }
}

CHANNELS.NovoItemPedido.subscribe(router)
