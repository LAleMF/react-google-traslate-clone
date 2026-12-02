import { useEffect, useState } from 'react'

//Debounce es una técnica para limitar la cantidad de veces que se ejecuta una función en un período de tiempo determinado. 
// En este caso, se utiliza para retrasar la actualización del estado de un componente hasta que el usuario haya dejado 
// de escribir durante un tiempo determinado. Esto es útil para evitar llamadas innecesarias a la API mientras el usuario está escribiendo.
export function useDebounce<T>(value: T, delay: 500) {
    const [debouncedValue, setDebouncedValue] = useState(value)

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value)
        }, delay)
        return () => {
            clearTimeout(timer)
        }
    }, [value, delay])

    return debouncedValue
}