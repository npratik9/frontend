export const TableSkeleton = ({rows, cols}: Readonly<{rows: number, cols: number}>) => {
  return (
    <>
      {[...Array(rows)].map((_, i: number) => (
        <tr key={i}>
          {[...Array(cols)].map((_, j: number) => (
            <td key={"key"+j} className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
              <p className="p-1.5 w-[90%] bg-gray-400 animate-pulse rounded-md"></p>
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}