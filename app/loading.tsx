export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mx-auto mb-4"></div>
        <h2 className="text-xl font-semibold text-white mb-2">Loading RightsGuard</h2>
        <p className="text-white text-opacity-70">Preparing your rights information...</p>
      </div>
    </div>
  );
}
