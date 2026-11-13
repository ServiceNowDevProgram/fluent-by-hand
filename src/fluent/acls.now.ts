import { Acl } from '@servicenow/sdk/core'
import { guestServices, rideInspector, rideOpsManager } from './roles.now'

// Ride: guest services and inspectors read (managers inherit inspector).
Acl({
    $id: Now.ID['ride_read'],
    type: 'record',
    table: 'x_679488_rideops_ride',
    operation: 'read',
    roles: [guestServices, rideInspector],
})

// Ride: only inspectors write; guest services stays read-only.
Acl({
    $id: Now.ID['ride_write'],
    type: 'record',
    table: 'x_679488_rideops_ride',
    operation: 'write',
    roles: [rideInspector],
})

// Ride status: only managers.
Acl({
    $id: Now.ID['ride_status_write'],
    type: 'record',
    table: 'x_679488_rideops_ride',
    field: 'status',
    operation: 'write',
    roles: [rideOpsManager],
})

// Your Turn: inspections. Guest services reads, never writes.
Acl({
    $id: Now.ID['inspection_read'],
    type: 'record',
    table: 'x_679488_rideops_ride_inspection',
    operation: 'read',
    roles: [guestServices, rideInspector],
})

Acl({
    $id: Now.ID['inspection_write'],
    type: 'record',
    table: 'x_679488_rideops_ride_inspection',
    operation: 'write',
    roles: [rideInspector],
})

// Only inspectors write the result field.
Acl({
    $id: Now.ID['inspection_result_write'],
    type: 'record',
    table: 'x_679488_rideops_ride_inspection',
    field: 'result',
    operation: 'write',
    roles: [rideInspector],
})
