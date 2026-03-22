import { useEffect, useMemo, useState } from 'react'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import type { DocumentData, QuerySnapshot } from 'firebase/firestore'
import { db } from '../lib/firebase'

export type JournalEntry = {
  id: string
  title: string
  body: string
  tags: string[]
  mood?: string
  createdAt?: Date
}

type HookState = {
  entries: JournalEntry[]
  loading: boolean
  error?: string
}

const mapSnapshot = (snapshot: QuerySnapshot<DocumentData>): JournalEntry[] =>
  snapshot.docs.map((doc) => {
    const data = doc.data()
    const createdAt = data.createdAt?.toDate?.() ?? undefined
    return {
      id: doc.id,
      title: data.title ?? 'Untitled',
      body: data.body ?? '',
      tags: data.tags ?? [],
      mood: data.mood ?? undefined,
      createdAt,
    }
  })

export const useJournalEntries = (): HookState => {
  const [state, setState] = useState<HookState>({
    entries: [],
    loading: true,
  })

  useEffect(() => {
    const q = query(
      collection(db, 'journalEntries'),
      orderBy('createdAt', 'desc'),
    )

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setState({ entries: mapSnapshot(snapshot), loading: false })
      },
      (error) => {
        setState({
          entries: [],
          loading: false,
          error: error.message,
        })
      },
    )

    return unsubscribe
  }, [])

  const sortedEntries = useMemo(
    () =>
      [...state.entries].sort((a, b) => {
        const aTime = a.createdAt?.getTime() ?? 0
        const bTime = b.createdAt?.getTime() ?? 0
        return bTime - aTime
      }),
    [state.entries],
  )

  return { ...state, entries: sortedEntries }
}
