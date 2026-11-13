import React, { useEffect, useMemo, useState } from 'react'
import { RideService, type WaitTime } from './services/RideService'
import './app.css'

const REFRESH_MS = 30_000

export default function App() {
    const rideService = useMemo(() => new RideService(), [])
    const [rides, setRides] = useState<WaitTime[]>([])
    const [error, setError] = useState<string | null>(null)

    // Your Turn (7-35): read the wait-times API and refresh every 30 seconds
    useEffect(() => {
        const load = () =>
            rideService
                .waitTimes()
                .then((data) => {
                    setRides(data)
                    setError(null)
                })
                .catch((err) => setError(err.message))
        void load()
        const timer = setInterval(load, REFRESH_MS)
        return () => clearInterval(timer)
    }, [rideService])

    return (
        <div className="ride-board">
            <h1>Ride Board</h1>
            {error && <p className="error">{error}</p>}
            <table>
                <thead>
                    <tr>
                        <th>Ride</th>
                        <th>Wait (min)</th>
                    </tr>
                </thead>
                <tbody>
                    {rides.map((ride) => (
                        <tr key={ride.name}>
                            <td>{ride.name}</td>
                            <td>{ride.wait_time}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
