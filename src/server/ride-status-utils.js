import { gs, GlideRecord } from '@servicenow/glide'

// False when the ride has a failed inspection today.
export function canOpen(ride) {
    const inspection = new GlideRecord('x_679488_rideops_ride_inspection')
    inspection.addQuery('ride', ride.getUniqueValue())
    inspection.addQuery('result', 'fail')
    inspection.addQuery('sys_created_on', '>=', gs.beginningOfToday())
    inspection.setLimit(1)
    inspection.query()
    return !inspection.hasNext()
}

// Business rule script: block opening a ride after a failed inspection.
export function blockOpenAfterFailedInspection(current) {
    if (!canOpen(current)) {
        gs.addErrorMessage(
            `${current.getDisplayValue()} can't open: today's inspection failed.`)
        current.setAbortAction(true)
    }
}
