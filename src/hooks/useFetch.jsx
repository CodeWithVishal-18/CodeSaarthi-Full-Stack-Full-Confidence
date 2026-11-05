import { useEffect, useState } from "react";

function useFetch(url) {
    let [data, setData] = useState(null)
    let [error, setError] = useState(null)
    let [loading, setLoading] = useState(true)
    let [reloadKey, setReloadKey] = useState(0)

    useEffect(() => {
        let controller = new AbortController()
        let cancelled = false
        // Give up if the server doesn't answer within 10 seconds
        let timeoutId = setTimeout(() => controller.abort(), 10000)

        async function fetchData() {
            setLoading(true)
            setError(null)
            try {
                let response = await fetch(url, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`)
                }
                let responseData = await response.json()
                if (!cancelled) setData(responseData)
            } catch (err) {
                if (cancelled) return
                setError(err.name === "AbortError" ? new Error("Request timed out") : err)
            } finally {
                clearTimeout(timeoutId)
                if (!cancelled) setLoading(false)
            }
        }
        fetchData()

        // Runs when the component unmounts or the url changes
        return () => {
            cancelled = true
            clearTimeout(timeoutId)
            controller.abort()
        }
    }, [url, reloadKey])

    let retry = () => setReloadKey(k => k + 1)

    return { data, error, loading, retry }
}

export default useFetch;
