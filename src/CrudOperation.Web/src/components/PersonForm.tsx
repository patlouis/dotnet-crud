import { useState, type FormEvent } from 'react'
import { errorMessage } from '../api/people'
import { NAME_MAX_LENGTH, type PersonInput } from '../types/person'
import { Button } from './Button'

type PersonFormProps = {
  initialValues?: PersonInput
  submitLabel: string
  onSubmit: (input: PersonInput) => Promise<void>
  onCancel?: () => void
}

const emptyPerson: PersonInput = { firstName: '', lastName: '' }

const labelClasses = 'flex flex-col gap-1 text-sm font-semibold text-gray-700'
const inputClasses =
  'rounded-md border border-gray-300 px-2.5 py-2 text-base font-normal text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30'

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
    <form className="grid gap-x-4 gap-y-3 sm:grid-cols-2" onSubmit={handleSubmit}>
      <label className={labelClasses}>
        First name
        <input
          className={inputClasses}
          value={values.firstName}
          onChange={(event) => setValues({ ...values, firstName: event.target.value })}
          maxLength={NAME_MAX_LENGTH}
          required
        />
      </label>

      <label className={labelClasses}>
        Last name
        <input
          className={inputClasses}
          value={values.lastName}
          onChange={(event) => setValues({ ...values, lastName: event.target.value })}
          maxLength={NAME_MAX_LENGTH}
          required
        />
      </label>

      {error && (
        <p className="text-red-700 sm:col-span-2" role="alert">
          {error}
        </p>
      )}

      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : submitLabel}
        </Button>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}
