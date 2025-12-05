import { useQuery } from '@tanstack/react-query'
import { fetchCharactersByIds } from '../api/fetch-characters'
import type { RMCharacter } from '../types/RMCharacter'
import { randomIds } from '../utils/get-random-ids'
import { useMemo } from 'react'

/**
 * useCharacters
 * @param count: πόσοι χαρακτήρες θέλεις (π.χ. 5)
 * @param seed: κάθε φορά που αλλάζει το seed γίνεται refetch — βολικό για "Play Again"
 * options: επιπλέον react-query options override
 */
export function useCharacters(count = 5, seed?: string | number) {
  const ids = useMemo(() => randomIds(count), [count, seed])

  return useQuery<RMCharacter[], Error>({
    queryKey: ['characters', ids, seed],
    queryFn: () => fetchCharactersByIds(ids),
  })
}
