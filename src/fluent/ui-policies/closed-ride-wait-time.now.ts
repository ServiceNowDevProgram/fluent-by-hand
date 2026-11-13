import { UiPolicy } from '@servicenow/sdk/core'

UiPolicy({
    $id: Now.ID['closed_ride_wait_time'],
    shortDescription: 'Lock wait time when closed',
    table: 'x_679488_rideops_ride',
    conditions: 'status=closed',
    actions: [{ field: 'wait_time', readOnly: true, cleared: true }],
})
