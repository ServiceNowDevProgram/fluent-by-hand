// Extend Window interface to include g_ck property
declare global {
    interface Window {
        g_ck: string
    }
}

export interface Ride {
    name: string
    status: string
    park_zone: string
}

export interface WaitTime {
    name: string
    wait_time: number
}

export class RideService {
    // Every ride, straight from the Table API
    async list(): Promise<Ride[]> {
        const params = new URLSearchParams({
            sysparm_fields: 'name,status,park_zone',
        })
        const res = await fetch(`/api/now/table/x_679488_rideops_ride?${params}`, {
            headers: {
                Accept: 'application/json',
                'X-UserToken': window.g_ck,
            },
        })
        if (!res.ok) {
            throw new Error(`HTTP error ${res.status}`)
        }
        const { result } = await res.json()
        return result
    }

    // Your Turn (7-35): open rides and their waits from the Ride Ops scripted REST API
    async waitTimes(): Promise<WaitTime[]> {
        const res = await fetch('/api/x_679488_rideops/rides/wait-times', {
            headers: {
                Accept: 'application/json',
                'X-UserToken': window.g_ck,
            },
        })
        if (!res.ok) {
            throw new Error(`HTTP error ${res.status}`)
        }
        const { result } = await res.json()
        return result
    }
}
