import { gs, GlideRecord } from '@servicenow/glide'

type Ride = GlideRecord<'x_679488_rideops_ride'>
type Inspection = GlideRecord<'x_679488_rideops_ride_inspection'>

// False when the ride has a failed inspection today.
export function canOpen(ride: Ride): boolean {
    const inspection: Inspection = new GlideRecord('x_679488_rideops_ride_inspection')
    inspection.addQuery('ride', ride.getUniqueValue())
    inspection.addQuery('result', 'fail')
    inspection.addQuery('sys_created_on', '>=', gs.beginningOfToday())
    inspection.setLimit(1)
    inspection.query()
    return !inspection.hasNext()
}

// Business rule script: block opening a ride after a failed inspection.
export function blockOpenAfterFailedInspection(current: Ride) {
    if (!canOpen(current)) {
        gs.addErrorMessage(
            `${current.getDisplayValue('name')} can't open: today's inspection failed.`)
        current.setAbortAction(true)
    }
}
