export default function LeilanisCravingsERP() {
  const stats = [
    { label: 'Total Sales', value: '₱128,540' },
    { label: 'Orders Today', value: '342' },
    { label: 'Low Stock Alerts', value: '7' },
    { label: 'Customers', value: '1,294' },
  ];

  const products = [
    {
      name: 'Chicken Inasal Meal',
      stock: 45,
      price: '₱149',
    },
    {
      name: 'Leilani Burger Combo',
      stock: 22,
      price: '₱199',
    },
    {
      name: 'Iced Caramel Latte',
      stock: 65,
      price: '₱99',
    },
  ];

  const orders = [
    {
      id: '#LC1001',
      customer: 'Maria Santos',
      total: '₱450',
      status: 'Completed',
    },
    {
      id: '#LC1002',
      customer: 'John Cruz',
      total: '₱299',
      status: 'Pending',
    },
    {
      id: '#LC1003',
      customer: 'Anna Reyes',
      total: '₱780',
      status: 'Completed',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f4ef] text-gray-900 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-[#4b2e2b] text-white flex-col p-6 gap-6 shadow-2xl">
        <div>
          <h1 className="text-3xl font-bold">Leilani’s</h1>
          <p className="text-orange-200">Cravings ERP</p>
        </div>

        <nav className="flex flex-col gap-3 mt-6">
          {[
            'Dashboard',
            'POS',
            'Inventory',
            'Orders',
            'Customers',
            'Employees',
            'Reports',
            'Analytics',
            'Settings',
          ].map((item) => (
            <button
              key={item}
              className="text-left px-4 py-3 rounded-xl hover:bg-[#6d4c41] transition-all"
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-[#4b2e2b]">
              Welcome to Leilani’s Cravings
            </h2>
            <p className="text-gray-600 mt-1">
              Restaurant ERP & POS Management Dashboard
            </p>
          </div>

          <div className="flex gap-3">
            <button className="bg-[#ff914d] hover:bg-orange-500 text-white px-5 py-3 rounded-2xl shadow-lg transition-all">
              New Order
            </button>
            <button className="bg-[#4b2e2b] hover:bg-[#6d4c41] text-white px-5 py-3 rounded-2xl shadow-lg transition-all">
              Scan Barcode
            </button>
          </div>
        </div>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-3xl p-6 shadow-lg border border-orange-100"
            >
              <p className="text-gray-500 text-sm">{stat.label}</p>
              <h3 className="text-3xl font-bold mt-2 text-[#4b2e2b]">
                {stat.value}
              </h3>
            </div>
          ))}
        </section>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Inventory */}
          <div className="xl:col-span-2 bg-white rounded-3xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-[#4b2e2b]">
                Inventory
              </h3>
              <button className="bg-[#ff914d] text-white px-4 py-2 rounded-xl hover:bg-orange-500 transition-all">
                Add Product
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3">Product</th>
                    <th className="text-left py-3">Stock</th>
                    <th className="text-left py-3">Price</th>
                    <th className="text-left py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.name} className="border-b hover:bg-orange-50">
                      <td className="py-4">{product.name}</td>
                      <td className="py-4">{product.stock}</td>
                      <td className="py-4">{product.price}</td>
                      <td className="py-4">
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                          In Stock
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-[#4b2e2b] text-white rounded-3xl shadow-lg p-6">
            <h3 className="text-2xl font-bold mb-6">AI Insights</h3>

            <div className="space-y-4">
              <div className="bg-white/10 rounded-2xl p-4">
                <p className="font-semibold">Top Seller</p>
                <p className="text-orange-200">Chicken Inasal Meal</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <p className="font-semibold">Low Stock Alert</p>
                <p className="text-orange-200">Burger Patties running low</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <p className="font-semibold">Peak Sales Time</p>
                <p className="text-orange-200">12:00 PM - 2:00 PM</p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <p className="font-semibold">AI Recommendation</p>
                <p className="text-orange-200">
                  Add combo promo for drinks during afternoon hours.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Orders */}
        <section className="bg-white rounded-3xl shadow-lg p-6 mt-8 border border-orange-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-[#4b2e2b]">
              Recent Orders
            </h3>

            <input
              placeholder="Search orders..."
              className="border border-orange-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Order ID</th>
                  <th className="text-left py-3">Customer</th>
                  <th className="text-left py-3">Total</th>
                  <th className="text-left py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-orange-50">
                    <td className="py-4">{order.id}</td>
                    <td className="py-4">{order.customer}</td>
                    <td className="py-4">{order.total}</td>
                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          order.status === 'Completed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* POS Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-3xl shadow-lg p-6 border border-orange-100">
            <h3 className="text-2xl font-bold text-[#4b2e2b] mb-6">
              POS Checkout
            </h3>

            <div className="space-y-4">
              <input
                placeholder="Scan barcode or search product"
                className="w-full border border-orange-200 rounded-2xl px-4 py-4 text-lg outline-none focus:ring-2 focus:ring-orange-300"
              />

              <div className="grid grid-cols-2 gap-4">
                <button className="bg-[#ff914d] hover:bg-orange-500 text-white py-4 rounded-2xl font-semibold transition-all">
                  Cash Payment
                </button>

                <button className="bg-[#4b2e2b] hover:bg-[#6d4c41] text-white py-4 rounded-2xl font-semibold transition-all">
                  QR Payment
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6 border border-orange-100">
            <h3 className="text-2xl font-bold text-[#4b2e2b] mb-6">
              Quick Actions
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {[
                'Add Inventory',
                'Generate Report',
                'Manage Employees',
                'Customer Rewards',
                'Sales Analytics',
                'Settings',
              ].map((action) => (
                <button
                  key={action}
                  className="bg-orange-50 hover:bg-orange-100 border border-orange-100 rounded-2xl p-5 text-left transition-all"
                >
                  <p className="font-semibold text-[#4b2e2b]">{action}</p>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
