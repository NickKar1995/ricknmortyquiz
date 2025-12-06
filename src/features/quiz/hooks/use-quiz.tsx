import { useState } from 'react'

/**
 * useQuiz
 * returns quiz state and handlers
 */
export function useQuiz() {
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const totalQuestions = 5
  const isQuizComplete = currentQuestionIndex >= totalQuestions

  const submitAnswer = (correctAnswer: string) => {
    console.log(selectedAnswer, correctAnswer, currentQuestionIndex)
    if (selectedAnswer === correctAnswer) {
      setScore((prev) => prev + 1)
    }
    setCurrentQuestionIndex((prev) => prev + 1)
    setIsAnswered(true)
  }

  const resetQuiz = () => {
    setScore(0)
    setCurrentQuestionIndex(0)
    setIsAnswered(false)
    setSelectedAnswer(null)
  }


  return {
    score,
    selectedAnswer,
    isAnswered,
    totalQuestions,
    setSelectedAnswer,
    submitAnswer,
    resetQuiz,
    isQuizComplete,
    currentQuestionIndex,
  }
}
