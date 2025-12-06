import { useCallback, useState } from 'react'

/**
 * useQuiz
 * returns quiz state and handlers
 */
export function useQuiz() {
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [isAnswered, setIsAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const totalQuestions = 5
  const isQuizComplete = currentQuestionIndex >= totalQuestions

  const submitAnswer = (correctAnswer: string) => {
    console.log(selectedAnswer, correctAnswer, currentQuestionIndex)
    if (isAnswered) return // αποφυγή double submit
    if (selectedAnswer === correctAnswer) {
      setIsCorrect(true)
      setScore((prev) => prev + 1)
    } else {
      setIsCorrect(false)
    }
    setIsAnswered(true)
  }

  const nextQuestion = () => {
    setSelectedAnswer(null)
    setIsAnswered(false)
    setCurrentQuestionIndex((prev) => prev + 1)
  }

  const resetQuiz = () => {
    setScore(0)
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setIsAnswered(false)
  }

  const getOptionStatus = useCallback(
    (optionName: string, correctName: string) => {
      if (!isAnswered) return 'neutral'
      if (optionName === correctName) return 'correct'
      if (optionName === selectedAnswer) return 'wrong'
      return 'faded'
    },
    [isAnswered, selectedAnswer]
  )

  const getOptionClass = useCallback(
    (optionName: string, correctName: string) => {
      const status = getOptionStatus(optionName, correctName)
      if (status === 'correct')
        return 'bg-green-50 border-green-400 text-green-800'
      if (status === 'wrong') return 'bg-red-50 border-red-400 text-red-800'
      if (status === 'faded') return 'opacity-60'
      return 'hover:border-primary/50'
    },
    [getOptionStatus]
  )

  return {
    score,
    selectedAnswer,
    totalQuestions,
    isQuizComplete,
    currentQuestionIndex,
    isAnswered,
    isCorrect,
    setIsAnswered,
    setSelectedAnswer,
    nextQuestion,
    submitAnswer,
    resetQuiz,
    getOptionClass,
  }
}
