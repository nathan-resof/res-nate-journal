import './App.css'
import { JournalEntryForm } from './components/JournalEntryForm'
import { JournalEntryList } from './components/JournalEntryList'
import { useJournalEntries } from './hooks/useJournalEntries'

function App() {
  const { entries, loading, error } = useJournalEntries()

  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">Res × Hoggie build log</p>
        <h1>Ship log</h1>
        <p className="lede">
          Lightweight journal that reads and writes directly to Firebase, so the
          story keeps flowing without redeploying the site.
        </p>
        <div className="hero-meta">
          <div>
            <span className="meta-label">Entries</span>
            <span className="meta-value">{entries.length}</span>
          </div>
          <div>
            <span className="meta-label">Backend</span>
            <span className="meta-value">Firestore</span>
          </div>
          <div>
            <span className="meta-label">Hosting</span>
            <span className="meta-value">Firebase Hosting</span>
          </div>
        </div>
      </header>

      <main>
        <JournalEntryForm />
        <JournalEntryList entries={entries} loading={loading} error={error} />
      </main>
    </div>
  )
}

export default App
