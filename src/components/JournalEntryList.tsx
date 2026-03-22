import type { JournalEntry } from '../hooks/useJournalEntries'
import { JournalEntryCard } from './JournalEntryCard'

type Props = {
  entries: JournalEntry[]
  loading: boolean
  error?: string
}

export const JournalEntryList = ({ entries, loading, error }: Props) => {
  if (loading) {
    return (
      <section className="entries">
        <p className="status">Loading entries from Firebase…</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className="entries">
        <p className="status error">
          Could not load entries: <span>{error}</span>
        </p>
      </section>
    )
  }

  if (!entries.length) {
    return (
      <section className="entries empty">
        <p>No entries yet — use the form above to log the first one.</p>
      </section>
    )
  }

  return (
    <section className="entries">
      {entries.map((entry) => (
        <JournalEntryCard key={entry.id} entry={entry} />
      ))}
    </section>
  )
}
