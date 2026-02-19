export function DataState({ loading, error, fallbackText }) {
  if (loading) {
    return <p className="hint">Loading live data from the API...</p>
  }
  if (error) {
    return <p className="hint warning">{fallbackText}</p>
  }
  return null
}
