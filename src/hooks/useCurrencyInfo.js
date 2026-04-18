import { useEffect, useState } from "react"

function useCurrencyInfo(currency) {
    const [data, setData] = useState({})
    
    useEffect(() => {
        fetch(`https://api.frankfurter.dev/latest?from=${currency}`)
            .then((res) => res.json())
            .then((res) => {
                // Add the base currency with rate 1.0
                const ratesWithBase = {
                    [currency]: 1,
                    ...res.rates
                }
                setData(ratesWithBase)
            })
            .catch((error) => console.log("Error fetching currency data:", error))
    }, [currency])
    
    
    return data
}

export default useCurrencyInfo;
