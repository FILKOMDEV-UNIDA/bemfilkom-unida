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

export type FormattedEventDate = {
  day: string
  month: string
  year: string
  full: string
}

export type EventCardDate = {
  day: string
  month: string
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
    return { day: '--', month: '---' }
  }

  return {
    day: match[3],
    month: (monthNames[Number(match[2]) - 1] ?? '---').toUpperCase(),
  }
}
