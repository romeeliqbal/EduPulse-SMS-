import StatusBadge from './StatusBadge'

export default function TableWrapper({ columns, rows }) {
  if (!columns.length || !rows.length) {
    return null
  }

  return (
    <div className="surface table-wrapper" role="region" aria-label="Data table" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`row-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td key={`cell-${rowIndex}-${cellIndex}`}>
                  {cellIndex === row.length - 1 && typeof cell === 'string' ? <StatusBadge value={cell} /> : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
