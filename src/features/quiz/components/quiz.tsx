import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/cards/card'
import { Label } from '@radix-ui/react-label'
import { RadioGroup, RadioGroupItem } from '@/components/lists/radio-group'
import { AspectRatio } from '@/components/aspect-ratio/aspect-ratio'
import { useCharacters } from '../hooks/use-characters'
import { useState } from 'react'
import { useQuiz } from '../hooks/use-quiz'
import { ModeToggle } from '@/components/mode-toggle/mode-toggle'
import { Button } from '@/components/button/button'
import type { RMCharacter } from '../types/RMCharacter'

export default function QuizPage() {
  const [seed, setSeed] = useState(() => Date.now())
  const {
    setSelectedAnswer,
    resetQuiz,
    submitAnswer,
    nextQuestion,
    getOptionClass,
    selectedAnswer,
    score,
    isQuizComplete,
    currentQuestionIndex,
    totalQuestions,
    isAnswered,
  } = useQuiz()

  const {
    data: characters,
    isLoading,
    isError,
    error,
    questions,
  } = useCharacters(25, 5, seed)

  const handleQuestions = () => {
    if (!isAnswered) {
      submitAnswer(currentCharacter.name)
      return
    }
    nextQuestion()
  }
  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        Φόρτωση...
      </div>
    )
  if (isError)
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        Σφάλμα: {error?.message ?? 'unknown'}
      </div>
    )
  if (isQuizComplete)
    return (
      <div className="p-6 md:p-0 h-screen flex justify-center items-center">
        <Card className="p-6 w-full max-w-2xl ">
          <CardHeader className=" flex flex-col items-center gap-1">
            <CardTitle>Quiz Τέλος! Σκορ: {score}</CardTitle>
            <CardDescription>Άλλη μία προσπάθεια;</CardDescription>
          </CardHeader>
          <CardFooter className="flex flex-col gap-2">
            <div className="text-sm text-muted-foreground">
              Score: {score} / {totalQuestions}
            </div>
            <Button
              onClick={() => {
                setSeed(Date.now())
                resetQuiz()
              }}
              className="px-6 py-2 bg-primary-foreground text-primary border-2 border-border rounded-lg  hover:border-primary/50"
            >
              Restart Quiz
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  const q = questions[currentQuestionIndex]
  const currentCharacter = q.options[q.correctIndex]
  if (!currentCharacter) return <div>Δεν βρέθηκαν χαρακτήρες</div>

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="p-3 md:p-1 flex justify-end">
        <ModeToggle />
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-primary">
            Rick and Morty Quiz
          </h1>
          <p className="text-muted-foreground">
            Ποιος είναι αυτός ο χαρακτήρας;
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              Ερώτηση {currentQuestionIndex + 1} από {totalQuestions}
            </CardTitle>
            <CardDescription>
              Μάντεψε τον χαρακτήρα από την εικόνα
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Character Image */}
            <div className="w-full max-w-md mx-auto">
              <AspectRatio ratio={1}>
                <img
                  src={currentCharacter.image}
                  alt="Mystery character"
                  className="rounded-lg object-cover w-full h-full border-2 border-border shadow-md"
                />
              </AspectRatio>
            </div>

            {/* Answer Options */}
            <RadioGroup
              value={selectedAnswer}
              onValueChange={setSelectedAnswer}
            >
              {questions[currentQuestionIndex].options.map((char: RMCharacter) => {
                const optionClass = getOptionClass(
                  char.name,
                  currentCharacter.name
                )

                return (
                  <div
                    key={char.id}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 border-border transition-colors ${optionClass}`}
                  >
                    <RadioGroupItem
                      value={char.name}
                      id={char.name}
                      disabled={isAnswered}
                    />
                    <Label
                      htmlFor={char.name}
                      className="flex-1 cursor-pointer"
                    >
                      {char.name}
                    </Label>
                  </div>
                )
              })}
            </RadioGroup>
          </CardContent>
          <CardFooter className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">
              Score: {score} / {totalQuestions}
            </div>

            <Button
              onClick={() => {
                handleQuestions()
              }}
              className="px-6 py-2 bg-primary-foreground text-primary border-2 border-border rounded-lg  hover:border-primary/50"
            >
              {!isAnswered ? 'Submit Answer' : 'Continue'}
            </Button>
          </CardFooter>
        </Card>

        {/* Debug Info - αφαίρεσε αργότερα */}
        <div className="text-xs text-muted-foreground">
          <p>Loaded {characters?.length} characters</p>
          <p>
            Current: {currentCharacter.name} (ID: {currentCharacter.id})
          </p>
        </div>
      </div>
    </div>
  )
}
