const monthNames = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
]

const monthLines = [
  ['ja', 'nu', 'ari'],
  ['feb', 'ru', 'ari'],
  ['ma', 'ret'],
  ['ap', 'ril'],
  ['mei'],
  ['ju', 'ni'],
  ['ju', 'li'],
  ['agus', 'tus'],
  ['sep', 'tem', 'ber'],
  ['ok', 'to', 'ber'],
  ['no', 'vem', 'ber'],
  ['des', 'em', 'ber'],
]

export type FormattedEventDate = {
  day: string
  month: string
  year: string
  full: string
}

export type EventCardDate = {
  day: string
  monthLines: string[]
}

export function formatEventDate(isoDate: string): FormattedEventDate {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)

  if (!match) {
    return { day: '--', month: '---', year: '', full: isoDate }
  }

  const year = match[1]
  const monthIndex = Number(match[2]) - 1
  const month = monthNames[monthIndex] ?? '---'
  const day = String(Number(match[3]))

  return { day, month, year, full: `${day} ${month} ${year}` }
}

export function formatEventCardDate(isoDate: string): EventCardDate {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)

  if (!match) {
    return { day: '--', monthLines: ['---'] }
  }

  const monthIndex = Number(match[2]) - 1

  return {
    day: match[3],
    monthLines: monthLines[monthIndex] ?? ['---'],
  }
}
