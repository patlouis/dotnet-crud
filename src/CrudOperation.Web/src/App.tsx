import { useEffect, useState } from 'react'
import { createPerson, deletePerson, errorMessage, getPeople, updatePerson } from './api/people'
import { Card } from './components/Card'
import { PeopleTable } from './components/PeopleTable'
import { PersonForm } from './components/PersonForm'
import type { Person, PersonInput } from './types/person'

function App() {
  const [people, setPeople] = useState<Person[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editing, setEditing] = useState<Person | null>(null)
  const [reloadCount, setReloadCount] = useState(0)

  // Loads the list on first render, and again every time reload() is called.
  useEffect(() => {
    // Set on cleanup, so a slow, older response can't overwrite newer data.
    let ignore = false

    getPeople()
      .then((data) => {
        if (!ignore) {
          setPeople(data)
          setError(null)
        }
      })
      .catch((err: unknown) => {
        if (!ignore) {
          setError(errorMessage(err))
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false)
        }
      })

    return () => {
      ignore = true
    }
  }, [reloadCount])

  function reload() {
    setReloadCount((count) => count + 1)
  }

  // Errors from create and update are shown by the form, so these let them through.
  async function handleCreate(input: PersonInput) {
    await createPerson(input)
    reload()
  }

  async function handleUpdate(input: PersonInput) {
    if (!editing) {
      return
    }

    await updatePerson(editing.id, input)
    setEditing(null)
    reload()
  }

  async function handleDelete(person: Person) {
    if (!window.confirm(`Delete ${person.firstName} ${person.lastName}?`)) {
      return
    }

    try {
      await deletePerson(person.id)

      if (editing?.id === person.id) {
        setEditing(null)
      }

      reload()
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">People</h1>
        <p className="mt-1 text-gray-600">Add, edit and remove people stored by the CrudOperation API.</p>
      </header>

      <Card title={editing ? `Edit ${editing.firstName} ${editing.lastName}` : 'Add a person'}>
        <PersonForm
          key={editing?.id ?? 'new'}
          initialValues={editing ? { firstName: editing.firstName, lastName: editing.lastName } : undefined}
          submitLabel={editing ? 'Save changes' : 'Add person'}
          onSubmit={editing ? handleUpdate : handleCreate}
          onCancel={editing ? () => setEditing(null) : undefined}
        />
      </Card>

      <Card title="All people">
        {error && (
          <p className="mb-4 text-red-700" role="alert">
            {error}
          </p>
        )}
        {loading ? (
          <p className="text-gray-600">Loading…</p>
        ) : (
          <PeopleTable people={people} onEdit={setEditing} onDelete={handleDelete} />
        )}
      </Card>
    </main>
  )
}

export default App
