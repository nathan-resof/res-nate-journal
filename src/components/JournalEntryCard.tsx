import { format } from 'date-fns'
import type { JournalEntry } from '../hooks/useJournalEntries'

const formatDate = (date?: Date) => {
  if (!date) return 'timestamp pending'
  return format(date, 'MMM d, yyyy • h:mm a')
}

type Props = {
  entry: JournalEntry
}

export const JournalEntryCard = ({ entry }: Props) => {
  return (
    <article className="entry-card">
      <header>
        <div>
          <p className="entry-date">{formatDate(entry.createdAt)}</p>
          <h3>{entry.title}</h3>
        </div>
        {entry.mood && <span className="pill mood">{entry.mood}</span>}
      </header>
      <p className="entry-body">{entry.body || '—'}</p>
      {!!entry.tags.length && (
        <div className="tag-row">
          {entry.tags.map((tag) => (
            <span key={tag} className="pill tag">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}
