import { Role } from '@servicenow/sdk/core'

export const rideInspector = Role({
    name: 'x_679488_rideops.ride_inspector',
    description: 'Records daily inspections',
})

export const rideOpsManager = Role({
    name: 'x_679488_rideops.ride_ops_manager',
    description: 'Opens and closes rides',
    containsRoles: [rideInspector],
})

export const guestServices = Role({
    name: 'x_679488_rideops.guest_services',
    description: 'Read-only access to ride status for guest questions',
})
