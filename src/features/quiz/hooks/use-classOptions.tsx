export function useClassOptions(
  isAnswered: boolean,
  selectedAnswer: string | null
) {
  const getOptionStatus = (optionName: string, correctName: string) => {
    if (!isAnswered) return 'neutral'
    if (optionName === correctName) return 'correct'
    if (optionName === selectedAnswer) return 'wrong'
    return 'faded'
  }

  const getOptionClass = (optionName: string, correctName: string) => {
    const status = getOptionStatus(optionName, correctName)
    if (status === 'correct') return 'status-correct'
    if (status === 'wrong') return 'status-wrong'
    if (status === 'faded') return 'status-faded'
    return 'status-neutral'
  }

  return { getOptionClass }
}
