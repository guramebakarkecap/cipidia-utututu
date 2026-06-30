export default function AdminDashboard() {
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-gray-500 mb-8">
                Monitor the marketplace and manage discounts here.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border rounded p-4">
                    <h2 className="font-bold mb-1">Marketplace Monitoring</h2>
                    <p className="text-gray-500 text-sm">Coming in Level 6</p>
                </div>
                <div className="border rounded p-4">
                    <h2 className="font-bold mb-1">Vouchers & Promos</h2>
                    <p className="text-gray-500 text-sm">Coming in Level 6</p>
                </div>
            </div>
        </main>
    );
}