import './App.css'
import QuizPage from './features/quiz/components/quiz'
import { ErrorBoundary } from 'react-error-boundary'

function App() {
  return (
    <>
      <ErrorBoundary fallback={<div>Something went wrong</div>}>
        <QuizPage />
      </ErrorBoundary>
    </>
  )
}

export default App
