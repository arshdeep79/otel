import React, {
    createContext,
    useContext,
    useEffect
} from 'react'
import { telemetry } from './telemetry'

const TelemetryContext = createContext(null)

export function TelemetryProvider({
    children
}: {
    children: React.ReactNode
}) {
    useEffect(() => {
        // Initialize telemetry
        telemetry.init()
    }, [])

    return (
        <TelemetryContext.Provider value={null} >
            {children}
        </TelemetryContext.Provider>
    )
}

/** ---------- Hooks ---------- */

export function useTelemetry() {
    const ctx = useContext(TelemetryContext)
    if (!ctx) {
        throw new Error(
            'useTelemetry must be used inside TelemetryProvider'
        )
    }
    return telemetry
}
