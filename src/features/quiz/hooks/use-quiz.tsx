import { useState } from 'react'
import { useCharacters } from './use-characters'

/**
 * useQuiz
 * Returns Quiz state and handlers
 */
export function useQuiz() {
  const [seed, setSeed] = useState(() => Date.now())
  const [score, setScore] = useState(0)
  const { isLoading, isError, error, questions } = useCharacters(25, 5, seed)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [isAnswered, setIsAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const totalQuestions = 5
  const isQuizComplete = currentQuestionIndex >= totalQuestions
  let currentCharacter = null

  if (questions.length > 0 && currentQuestionIndex < questions.length) {
    const q = questions[currentQuestionIndex]
    currentCharacter = q.options[q.correctIndex]
  }

  const submitAnswer = (correctAnswer: string) => {
    console.log(selectedAnswer, 'correct', correctAnswer)
    if (isAnswered) return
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

  const handleQuestions = () => {
    if (!isAnswered) {
      submitAnswer(String(currentCharacter!.id))
      return
    }
    nextQuestion()
  }

  return {
    score,
    selectedAnswer,
    totalQuestions,
    isQuizComplete,
    currentQuestionIndex,
    isAnswered,
    isCorrect,
    isLoading,
    isError,
    error,
    questions,
    currentCharacter,
    setSeed,
    setIsAnswered,
    setSelectedAnswer,
    nextQuestion,
    submitAnswer,
    resetQuiz,
    handleQuestions,
  }
}
