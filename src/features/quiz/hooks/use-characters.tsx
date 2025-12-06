import { useQuery } from '@tanstack/react-query'
import { fetchCharactersByIds } from '../api/fetch-characters'
import type { RMCharacter } from '../types/RMCharacter'
import { randomIds } from '../utils/get-random-ids'
import { useMemo } from 'react'

/**
 * useCharacters
 * @param count: πόσοι χαρακτήρες θέλεις (π.χ. 5)
 * @param seed: κάθε φορά που αλλάζει το seed γίνεται refetch — βολικό για "Play Again"
 */
export function useCharacters(
  count = 25,
  charsPerQuestion = 5,
  seed?: string | number
) {
  const ids = useMemo(() => randomIds(count), [count, seed])
  const { data, isLoading, isError, error } = useQuery<RMCharacter[], Error>({
    queryKey: ['characters', ids, seed],
    queryFn: () => fetchCharactersByIds(ids),
  })

  const questions = useMemo(() => {
    if (!data || data.length === 0) return []
    const result: RMCharacter[][] = []
    for (let i = 0; i < data.length; i += charsPerQuestion) {
      result.push(data.slice(i, i + charsPerQuestion))
    }
    return result
  }, [data, charsPerQuestion])


  return { questions, data, isLoading, isError, error }
}
