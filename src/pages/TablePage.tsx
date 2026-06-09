export default function TablePage() {
  const rows = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Table of 10</h1>
        <table className="border-collapse mx-auto">
          <tbody>
            {rows.map((num) => (
              <tr key={num} className="border-b border-gray-200">
                <td className="py-2 px-6 text-lg text-gray-700 font-medium text-right">
                  10
                </td>
                <td className="py-2 px-4 text-lg text-gray-500">&times;</td>
                <td className="py-2 px-6 text-lg text-gray-700 font-medium text-center">
                  {num}
                </td>
                <td className="py-2 px-4 text-lg text-gray-500">=</td>
                <td className="py-2 px-6 text-lg font-bold text-blue-600 text-left">
                  {10 * num}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
