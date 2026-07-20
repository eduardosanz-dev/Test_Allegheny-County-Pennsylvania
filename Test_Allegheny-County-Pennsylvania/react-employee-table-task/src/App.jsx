import { useMemo, useState } from 'react'
import employees from './data/Task1-data.json'

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortDirection, setSortDirection] = useState('none')

  const filteredEmployees = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    const result = employees.filter((employee) => {
      const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase()
      return fullName.includes(normalizedSearch)
    })

    if (sortDirection === 'asc') {
      return [...result].sort((a, b) => a.salary - b.salary)
    }

    if (sortDirection === 'desc') {
      return [...result].sort((a, b) => b.salary - a.salary)
    }

    return result
  }, [searchTerm, sortDirection])

  function toggleSalarySort() {
    setSortDirection((current) => {
      if (current === 'none') return 'asc'
      if (current === 'asc') return 'desc'
      return 'none'
    })
  }

  const sortIndicator =
    sortDirection === 'asc' ? '↑' : sortDirection === 'desc' ? '↓' : '↕'

  return (
    <main className="page-shell">
      <section className="card" aria-labelledby="employee-list-heading">
        <div className="header-row">
          <div>
            <p className="eyebrow">Company directory</p>
            <h1 id="employee-list-heading">Employee List</h1>
            <p className="subtitle">
              Search employees by name and sort them by salary.
            </p>
          </div>

          <span className="count-badge">
            {filteredEmployees.length} employee
            {filteredEmployees.length === 1 ? '' : 's'}
          </span>
        </div>

        <label className="search-field">
          <span className="sr-only">Search employee by name</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search employee by name..."
          />
        </label>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Department</th>
                <th scope="col">
                  <button
                    className="sort-button"
                    type="button"
                    onClick={toggleSalarySort}
                    aria-label="Sort employees by salary"
                  >
                    Salary <span aria-hidden="true">{sortIndicator}</span>
                  </button>
                </th>
                <th scope="col">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td className="employee-name">
                      {employee.firstName} {employee.lastName}
                    </td>
                    <td>{employee.department}</td>
                    <td>{currencyFormatter.format(employee.salary)}</td>
                    <td>
                      <span
                        className={`status ${
                          employee.active ? 'status-active' : 'status-inactive'
                        }`}
                      >
                        {employee.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="empty-state" colSpan="4">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default App
