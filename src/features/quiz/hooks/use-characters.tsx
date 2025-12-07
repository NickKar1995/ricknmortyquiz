import { useQuery } from '@tanstack/react-query'
import { fetchCharactersByIds } from '../api/fetch-characters'
import type { RMCharacter } from '../types/RMCharacter'
import { randomIds } from '../utils/get-random-ids'
import { useMemo, useState } from 'react'

/**
 * useCharacters
 * @param count: πόσοι χαρακτήρες θέλεις (π.χ. 5)
 * @param seed: κάθε φορά που αλλάζει το seed γίνεται refetch
 */
export function useCharacters(
  count = 25,
  charsPerQuestion = 5,
  seed?: string | number
) {
  const ids = randomIds(count)

  const { data, isLoading, isError, error } = useQuery<RMCharacter[], Error>({
    queryKey: ['characters', ids, seed],
    queryFn: () => fetchCharactersByIds(ids),
  })

  const questions: { options: RMCharacter[]; correctIndex: number }[] = []

  if (data && data.length > 0) {
    for (let i = 0; i < data.length; i += charsPerQuestion) {
      const correctIndex = Math.floor(Math.random() * charsPerQuestion) // 0..len-1
      questions.push({
        options: data.slice(i, i + charsPerQuestion),
        correctIndex,
      })
    }
  }

  return {
    questions,
    data,
    isLoading,
    isError,
    error,
  }
}
