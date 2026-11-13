import { ScriptAction } from '@servicenow/sdk/core'
import { onInspectionFailed } from '../server/inspection-events'
import { onRideClosed } from '../server/ride-events'

ScriptAction({
    $id: Now.ID['on_inspection_failed'],
    name: 'On inspection failed',
    eventName: 'x_679488_rideops.inspection.failed',
    active: true,
    script: onInspectionFailed,
})

// Your Turn
ScriptAction({
    $id: Now.ID['on_ride_closed'],
    name: 'On ride closed',
    eventName: 'x_679488_rideops.ride.closed',
    active: true,
    script: onRideClosed,
})
