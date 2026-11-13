import { UiPolicy } from '@servicenow/sdk/core'

// Your Turn (7-32): failure reason is required when an inspection fails
UiPolicy({
    $id: Now.ID['failed_inspection_reason'],
    shortDescription: 'Require failure reason on failed inspection',
    table: 'x_679488_rideops_ride_inspection',
    conditions: 'result=fail',
    actions: [{ field: 'failure_reason', visible: true, mandatory: true }],
})
