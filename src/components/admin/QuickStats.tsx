const QuickStats = () => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Quick Stats</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
          <p className="text-sm text-gray-600 dark:text-gray-300">Products in Stock</p>
          <p className="text-xl font-bold text-gray-800 dark:text-gray-100">1,500</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
          <p className="text-sm text-gray-600 dark:text-gray-300">Customers Active</p>
          <p className="text-xl font-bold text-gray-800 dark:text-gray-100">500</p>
        </div>
      </div>
    </div>
  );
};

export default QuickStats;


