export default function BuyerDashboard() {
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold mb-2">Buyer Dashboard</h1>
            <p className="text-gray-500 mb-8">
                Manage your wallet, cart, and orders here.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border rounded p-4">
                    <h2 className="font-bold mb-1">Wallet Balance</h2>
                    <p className="text-gray-500 text-sm">Coming in Level 3</p>
                </div>
                <div className="border rounded p-4">
                    <h2 className="font-bold mb-1">Cart</h2>
                    <p className="text-gray-500 text-sm">Coming in Level 3</p>
                </div>
                <div className="border rounded p-4">
                    <h2 className="font-bold mb-1">Order History</h2>
                    <p className="text-gray-500 text-sm">Coming in Level 3</p>
                </div>
            </div>
        </main>
    );
}