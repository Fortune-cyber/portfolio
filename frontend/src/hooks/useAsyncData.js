import { useEffect, useState } from 'react'

export default function useAsyncData(loader, fallback) {
  const [state, setState] = useState({
    data: fallback,
    loading: true,
    error: null,
  })

  useEffect(() => {
    let active = true
    loader()
      .then((data) => {
        if (!active) return
        if (data) {
          setState({ data, loading: false, error: null })
        } else {
          setState({ data: fallback, loading: false, error: null })
        }
      })
      .catch((err) => {
        if (!active) return
        setState({
          data: fallback,
          loading: false,
          error: err.message || 'Unable to load data.',
        })
      })
    return () => {
      active = false
    }
  }, [loader, fallback])

  return state
}
