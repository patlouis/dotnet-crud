import { useState, type FormEvent } from 'react'
import { errorMessage } from '../api/people'
import { NAME_MAX_LENGTH, type PersonInput } from '../types/person'

type PersonFormProps = {
  initialValues?: PersonInput
  submitLabel: string
  onSubmit: (input: PersonInput) => Promise<void>
  onCancel?: () => void
}

const emptyPerson: PersonInput = { firstName: '', lastName: '' }

// Used for both adding and editing. The parent gives it a new `key` to reset it.
export function PersonForm({ initialValues = emptyPerson, submitLabel, onSubmit, onCancel }: PersonFormProps) {
  const [values, setValues] = useState(initialValues)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError(null)

    try {
      await onSubmit({ firstName: values.firstName.trim(), lastName: values.lastName.trim() })
      setValues(emptyPerson)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="person-form" onSubmit={handleSubmit}>
      <label>
        First name
        <input
          value={values.firstName}
          onChange={(event) => setValues({ ...values, firstName: event.target.value })}
          maxLength={NAME_MAX_LENGTH}
          required
        />
      </label>

      <label>
        Last name
        <input
          value={values.lastName}
          onChange={(event) => setValues({ ...values, lastName: event.target.value })}
          maxLength={NAME_MAX_LENGTH}
          required
        />
      </label>

      {error && <p className="error" role="alert">{error}</p>}

      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving…' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
