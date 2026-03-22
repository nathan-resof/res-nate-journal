import { useState } from 'react'
import type { FormEvent } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../lib/firebase'

const initialState = {
  title: '',
  body: '',
  tags: '',
  mood: '',
}

type Props = {
  onSubmit?: () => void
}

export const JournalEntryForm = ({ onSubmit }: Props) => {
  const [form, setForm] = useState(initialState)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.title.trim() && !form.body.trim()) {
      setError('Add a title or some text before saving.')
      return
    }

    setSaving(true)
    setError(null)

    try {
      await addDoc(collection(db, 'journalEntries'), {
        title: form.title.trim() || 'Untitled entry',
        body: form.body.trim(),
        tags: form.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
        mood: form.mood.trim() || null,
        createdAt: serverTimestamp(),
      })
      setForm(initialState)
      onSubmit?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="journal-form" onSubmit={handleSubmit}>
      <header>
        <div>
          <h2>Log something new</h2>
          <p>Entries stream straight to Firebase — no redeploy required.</p>
        </div>
        <button type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save entry'}
        </button>
      </header>

      <label>
        Title
        <input
          name="title"
          placeholder="What’s the focus today?"
          value={form.title}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, title: event.target.value }))
          }
        />
      </label>

      <label>
        Journal text
        <textarea
          name="body"
          placeholder="Stream your build notes, blockers, or snapshots."
          rows={6}
          value={form.body}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, body: event.target.value }))
          }
        />
      </label>

      <div className="inline-inputs">
        <label>
          Tags (comma separated)
          <input
            name="tags"
            placeholder="productivity, shipping, launch"
            value={form.tags}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, tags: event.target.value }))
            }
          />
        </label>
        <label>
          Mood (optional)
          <input
            name="mood"
            placeholder="calm, energized, etc."
            value={form.mood}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, mood: event.target.value }))
            }
          />
        </label>
      </div>

      {error && <p className="form-error">{error}</p>}
    </form>
  )
}
