type Column<T> = {
  header: string;
  cell: (row: T) => React.ReactNode;
};

type Props<T> = {
  rows: T[];
  columns: Column<T>[];
  emptyMessage: string;
};

export function ResourceTable<T>({ rows, columns, emptyMessage }: Props<T>) {
  if (rows.length === 0) {
    return <p className="text-sm text-white/60">{emptyMessage}</p>;
  }

  return (
    <div className="overflow-x-auto border border-white/15">
      <table className="w-full min-w-[32rem] text-left text-sm">
        <thead className="border-b border-white/15 bg-white/[0.04] font-display text-xs tracking-[0.15em]">
          <tr>
            {columns.map((col) => (
              <th key={col.header} className="px-3 py-2 font-normal text-white/80">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-b border-white/10 last:border-0">
              {columns.map((col) => (
                <td key={col.header} className="px-3 py-2 align-top text-white/90">
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}