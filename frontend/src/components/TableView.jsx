const TableView = ({ tableData }) => {
  if (!tableData || !tableData.headers || !tableData.rows) {
    return null;
  }

  return (
    <div className="table-container my-4 rounded-lg border border-light-border dark:border-dark-border overflow-hidden">
      <table>
        <thead>
          <tr>
            {tableData.headers.map((header, index) => (
              <th key={index} className="text-left">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableView;
