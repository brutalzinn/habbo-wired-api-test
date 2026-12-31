import { randomInt } from 'node:crypto'
import { HabboPublicAPI, Hotel } from 'wired-api-wrapper-node'
import { CronExpressionParser } from 'cron-parser'

// carrega variáveis do .env em process.env (nativo do Node, sem dotenv)
try {
  process.loadEnvFile()
} catch {
  console.warn('.env não encontrado, usando apenas variáveis do ambiente')
}

const { WIRED_READ_KEY, WIRED_WRITE_KEY, WIRED_ROOM_ID } = process.env

const WEB_INPUT_GLOBAL_VARIAVEL = 'web_input'
const WEB_OUTPUT_GLOBAL_VARIAVEL = 'web_output'
const api = HabboPublicAPI.fromHotel(Hotel.BR)

const variables = await api.variables(
  Number(WIRED_ROOM_ID),
  String(WIRED_READ_KEY),
  String(WIRED_WRITE_KEY),
)

var i = 0
setInterval(async () => {
  await variables.global().changeVariable(WEB_OUTPUT_GLOBAL_VARIAVEL, BigInt(i++))
  const variavelAtual = await variables.global().getVariable(WEB_INPUT_GLOBAL_VARIAVEL)
  console.log(variavelAtual)
}, 5000)

// ///FUNÇÃO DE TESTE PARA VALIDAR O PROCESSAMENweb_pingTO DA FILA
// let minutosAdicionais = 0
// function getTestCron () {
//   minutosAdicionais += 1
//   const dataFutura = new Date(Date.now() + minutosAdicionais * 60_000)
//   const minuto = dataFutura.getMinutes()
//   const hora = dataFutura.getHours()
//   return `${minuto} ${hora} * * *`
// }

// ///DEFINO A FILA DE PROCESSAMENTO AQUI
// const queue = []
// ///DEFINO OS EVENTOS DO QUARTO
// const events = [
//   {
//     name: 'mata mata',
//     event: BigInt(1),
//     cron: getTestCron(),
//   },
//   {
//     name: 'encontre uma chave mágica',
//     event: BigInt(2),
//     cron: getTestCron(),
//   },
//   {
//     name: 'encontre uma chave mágica',
//     event: BigInt(3),
//     cron: getTestCron(),
//   },
// ]
// /// DOU FILL NO QUEUE
// function fillQueue () {
//   console.log('adicionando eventos na fila')
//   for (let i = 0; i < events.length; i++) {
//     const event = events[i]
//     try {
//       const interval = CronExpressionParser.parse(event.cron)
//       event.interval = interval.next().toDate()
//     } catch (ex) {
//       console.log('issue', ex)
//     }
//     queue.push(event)
//     console.log(`colocando na fila`, event)
//   }
// }

// ///PROCESSO A FILA USANDO UM SETINTERVAL PARA QUE O APP NÃO FECHE
// setInterval(async () => {
//   const dataAtual = new Date()
//   const lastEvent = queue[0]
//   console.log('VERIFICANDO... EVENT ATUAL', dataAtual)
//   if (lastEvent) {
//     ///COMPARO SE DEVO ACIONAR ESSE EVENTO

//     const eventDate = new Date(lastEvent.interval)
//     if (dataAtual > eventDate) {
//       console.log('iniciando evento', lastEvent)
//       ///ATUALIZO A VARIAVEL GLOBAL DENTRO DO QUARTO E USO UM EFEITO DE MENSAGEM PARA EXIBIR O EVENTO ATUAL
//       await variables.global().changeVariable(VARIAVEL_EVENTO_ATUAL, BigInt(lastEvent.event))
//       queue.shift(lastEvent)
//       console.log('evento removido da fila', lastEvent)
//     }
//     return
//   }
//   ///SE A FILA FICAR VAZIA, EU PROCESSO TODOS OS EVENTOS DE NOVO
//   if (queue.length === 0) {
//     console.log('fila processada. Iniciando nova queue')
//     fillQueue()
//   }
// }, 1000)

// fillQueue()
