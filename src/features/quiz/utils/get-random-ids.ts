const MAX_CHARACTER_ID = 826 

export function randomIds(count: number) {
  const set = new Set<number>()
  while (set.size < count) {
    set.add(Math.floor(Math.random() * MAX_CHARACTER_ID) + 1)
  }
  return Array.from(set)
}
