import { readFileSync } from 'node:fs'
import { prisma } from '../db.js'

// lê um arquivo "id=valor" por linha; divide só no primeiro "="
function parseFile(path) {
  const rows = new Map()
  for (const [i, line] of readFileSync(path, 'utf8').split(/\r?\n/).entries()) {
    if (!line.trim()) continue
    const sep = line.indexOf('=')
    const id = Number(line.slice(0, sep))
    if (sep === -1 || !Number.isInteger(id)) {
      console.warn(`${path}:${i + 1} linha inválida, ignorando: ${line}`)
      continue
    }
    rows.set(id, line.slice(sep + 1).trim()) // ids duplicados: vale o último
  }
  return rows
}

const sources = [
  { file: 'users.txt', model: prisma.usuario, field: 'nome' },
  { file: 'users_porta.txt', model: prisma.porta, field: 'porta' },
  { file: 'descricao.txt', model: prisma.descricao, field: 'descricao' },
]

for (const { file, model, field } of sources) {
  const rows = parseFile(file)
  await prisma.$transaction(
    [...rows].map(([id, value]) =>
      model.upsert({ where: { id }, create: { id, [field]: value }, update: { [field]: value } }),
    ),
  )
  console.log(`${file}: ${rows.size} linhas → ${await model.count()} registros`)
}

await prisma.$disconnect()
