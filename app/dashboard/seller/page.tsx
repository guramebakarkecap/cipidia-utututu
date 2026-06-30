export default function SellerDashboard() {
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold mb-2">Seller Dashboard</h1>
            <p className="text-gray-500 mb-8">
                Manage your store, products, and incoming orders here.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border rounded p-4">
                    <h2 className="font-bold mb-1">Store</h2>
                    <p className="text-gray-500 text-sm">Coming in Level 2</p>
                </div>
                <div className="border rounded p-4">
                    <h2 className="font-bold mb-1">Income Summary</h2>
                    <p className="text-gray-500 text-sm">Coming in Level 4</p>
                </div>
            </div>
        </main>
    );
}