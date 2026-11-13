import { Property } from '@servicenow/sdk/core'

// Your Turn (9-46), branch yt-close: park closing hour.
Property({
    $id: Now.ID['park_close_hour'],
    name: 'x_679488_rideops.park.close_hour',
    type: 'integer',
    value: 22,
    description: 'Hour of the day the park closes (24-hour clock).',
    roles: {
        read: ['x_679488_rideops.ride_ops_manager'],
        write: ['admin'],
    },
})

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

// Your Turn (9-46), branch yt-open: park opening hour.
Property({
    $id: Now.ID['park_open_hour'],
    name: 'x_679488_rideops.park.open_hour',
    type: 'integer',
    value: 9,
    description: 'Hour of the day the park opens (24-hour clock).',
    roles: {
        read: ['x_679488_rideops.ride_ops_manager'],
        write: ['admin'],
    },
})
