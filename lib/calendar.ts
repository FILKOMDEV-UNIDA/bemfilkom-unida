export type CalendarDay = {
  date: string
  day: number
  inMonth: boolean
}

export function toISODate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function getMonthGrid(year: number, month: number): CalendarDay[] {
  const first = new Date(year, month - 1, 1)
  const offset = (first.getDay() + 6) % 7
  const daysInMonth = new Date(year, month, 0).getDate()
  const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7
  const days: CalendarDay[] = []
  for (let i = 0; i < totalCells; i++) {
    const date = new Date(year, month - 1, 1 - offset + i)
    days.push({
      date: toISODate(date),
      day: date.getDate(),
      inMonth: date.getMonth() === month - 1,
    })
  }
  return days
}
