export default function DriverDashboard() {
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold mb-2">Driver Dashboard</h1>
            <p className="text-gray-500 mb-8">
                Find jobs, deliver orders, and track your earnings here.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border rounded p-4">
                    <h2 className="font-bold mb-1">Available Jobs</h2>
                    <p className="text-gray-500 text-sm">Coming in Level 5</p>
                </div>
                <div className="border rounded p-4">
                    <h2 className="font-bold mb-1">Earnings</h2>
                    <p className="text-gray-500 text-sm">Coming in Level 5</p>
                </div>
            </div>
        </main>
    );
}