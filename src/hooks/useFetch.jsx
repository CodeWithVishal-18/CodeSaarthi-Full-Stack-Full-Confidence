import { useEffect, useState } from "react";

function useFetch(url) {
    let [data, setData] = useState(null)
    let [error, setError] = useState(null)
    let [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchData() {
            setLoading(true)
            setError(null)
            try {
                let response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`)
                }
                let responseData = await response.json()
                setData(responseData)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [url])

    return { data, error, loading }
}

export default useFetch;
