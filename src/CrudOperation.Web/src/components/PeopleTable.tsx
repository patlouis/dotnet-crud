import type { Person } from '../types/person'
import { Button } from './Button'

type PeopleTableProps = {
  people: Person[]
  onEdit: (person: Person) => void
  onDelete: (person: Person) => void
}

const headerCellClasses = 'px-2 py-2.5 font-semibold'
const cellClasses = 'px-2 py-2.5'

export function PeopleTable({ people, onEdit, onDelete }: PeopleTableProps) {
  if (people.length === 0) {
    return <p className="text-gray-600">No people yet. Add the first one above.</p>
  }

  return (
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="border-b border-gray-200 text-xs tracking-wide text-gray-500 uppercase">
          <th className={headerCellClasses}>ID</th>
          <th className={headerCellClasses}>First name</th>
          <th className={headerCellClasses}>Last name</th>
          <th className={headerCellClasses}>
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {people.map((person) => (
          <tr key={person.id}>
            <td className={`${cellClasses} text-gray-500`}>{person.id}</td>
            <td className={cellClasses}>{person.firstName}</td>
            <td className={cellClasses}>{person.lastName}</td>
            <td className={cellClasses}>
              <div className="flex justify-end gap-2">
                <Button variant="secondary" onClick={() => onEdit(person)}>
                  Edit
                </Button>
                <Button variant="danger" onClick={() => onDelete(person)}>
                  Delete
                </Button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
