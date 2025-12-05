import { environment } from '@/config/environment'
import type { RMCharacter } from '../types/RMCharacter'

export async function fetchCharactersByIds(ids: number[]) {
  console.log('bika sto fetchCharactersByIds me ids:', ids)
  const res = await fetch(`${environment.apiUrl}/${ids.join(',')}`)
  //! Εδω μετα ενα error log service θα ηταν καλο
  if (!res.ok) throw new Error('Failed fetching characters')
  const data = await res.json()
  // API επιστρέφει object για single id, array για πολλά — normalize σε array
  return Array.isArray(data) ? (data as RMCharacter[]) : [data as RMCharacter]
}
