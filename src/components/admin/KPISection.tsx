const KPISection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Sales</p>
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">$12,345</p>
        </div>
        <span className="text-green-500 text-lg">+15%</span>
      </div>

      <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">New Orders</p>
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">125</p>
        </div>
        <span className="text-blue-500 text-lg">+8%</span>
      </div>

      <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">New Users</p>
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">34</p>
        </div>
        <span className="text-purple-500 text-lg">+20%</span>
      </div>

      <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Pending Tasks</p>
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">7</p>
        </div>
        <span className="text-red-500 text-lg">-2%</span>
      </div>
    </div>
  );
};

export default KPISection;


