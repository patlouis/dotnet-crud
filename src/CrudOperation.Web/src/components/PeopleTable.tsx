import type { Person } from '../types/person'

type PeopleTableProps = {
  people: Person[]
  onEdit: (person: Person) => void
  onDelete: (person: Person) => void
}

export function PeopleTable({ people, onEdit, onDelete }: PeopleTableProps) {
  if (people.length === 0) {
    return <p className="muted">No people yet. Add the first one above.</p>
  }

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>First name</th>
          <th>Last name</th>
          <th>
            <span className="visually-hidden">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {people.map((person) => (
          <tr key={person.id}>
            <td>{person.id}</td>
            <td>{person.firstName}</td>
            <td>{person.lastName}</td>
            <td>
              <div className="row-actions">
                <button type="button" className="secondary" onClick={() => onEdit(person)}>
                  Edit
                </button>
                <button type="button" className="danger" onClick={() => onDelete(person)}>
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
