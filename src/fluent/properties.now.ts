import { Property } from '@servicenow/sdk/core'

Property({
    $id: Now.ID['inspection_max_age'],
    name: 'x_679488_rideops.inspection.max_age_hours',
    type: 'integer',
    value: 24,
    description: 'Hours a passing inspection lets a ride open',
    roles: {
        read: ['x_679488_rideops.ride_ops_manager'],
        write: ['admin'],
    },
})

// Your Turn: the wait time (in minutes) that triggers an alert.
Property({
    $id: Now.ID['wait_time_alert_minutes'],
    name: 'x_679488_rideops.wait_time.alert_minutes',
    type: 'integer',
    value: 60,
    description:
        'Wait time in minutes at or above which a ride raises a long-wait alert.',
    roles: {
        read: ['x_679488_rideops.ride_ops_manager'],
        write: ['x_679488_rideops.ride_ops_manager'],
    },
})
