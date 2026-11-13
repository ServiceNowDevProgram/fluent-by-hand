import { gs, GlideRecord } from '@servicenow/glide'

type Insp = GlideRecord<'x_679488_rideops_ride_inspection'>

// Business rule: fire the event when an inspection fails.
export function queueFailed(current: Insp) {
    gs.eventQueue(
        'x_679488_rideops.inspection.failed',
        current,
        current.ride.toString(),
        current.failure_reason.toString()
    )
}

// Script action: the build calls this with the parameter names you use here.
export function onInspectionFailed(
    event: GlideRecord<'sysevent'>,
    current: Insp
) {
    gs.warn(
        current.getDisplayValue('ride') +
            ' failed: ' +
            event.parm2
    )
}
