import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['inspection_failed_event'],
    table: 'sysevent_register',
    data: {
        suffix: 'inspection.failed',
        event_name: 'x_679488_rideops.inspection.failed',
        table: 'x_679488_rideops_ride_inspection',
        fired_by: 'BR: Queue inspection failed',
        description: 'An inspection result changed to fail',
        priority: 100,
    },
})

// Your Turn: a ride closed.
Record({
    $id: Now.ID['ride_closed_event'],
    table: 'sysevent_register',
    data: {
        suffix: 'ride.closed',
        event_name: 'x_679488_rideops.ride.closed',
        table: 'x_679488_rideops_ride',
        fired_by: 'BR: Queue ride closed',
        description: 'A ride status changed to closed',
        priority: 100,
    },
})
