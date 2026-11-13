import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide'
import { addDays, differenceInHours } from 'date-fns'

type Ride = GlideRecord<'x_679488_rideops_ride'>
type Inspection = GlideRecord<'x_679488_rideops_ride_inspection'>

// Whole hours between a GlideDateTime and now.
export function hoursSince(when: GlideDateTime): number {
    return differenceInHours(Date.now(), when.getNumericValue())
}

// The ride's most recent inspection, or null if it has none.
function latestInspection(ride: Ride): Inspection | null {
    const inspection: Inspection = new GlideRecord('x_679488_rideops_ride_inspection')
    inspection.addQuery('ride', ride.getUniqueValue())
    inspection.orderByDesc('sys_created_on')
    inspection.setLimit(1)
    inspection.query()
    return inspection.next() ? inspection : null
}

// True when the latest inspection passed and is recent enough to open on.
export function canOpen(ride: Ride): boolean {
    const latest = latestInspection(ride)
    if (!latest || latest.result.toString() !== 'pass') {
        return false
    }
    const maxAge = parseInt(
        gs.getProperty('x_679488_rideops.inspection.max_age_hours', '24'),
        10
    )
    const inspectedOn = new GlideDateTime(latest.sys_created_on.toString())
    return hoursSince(inspectedOn) < maxAge
}

// Your Turn: the next inspection is due one day after the latest one.
export function nextInspectionDue(ride: Ride): GlideDateTime | null {
    const latest = latestInspection(ride)
    if (!latest) {
        return null
    }
    const inspectedOn = new GlideDateTime(latest.sys_created_on.toString())
    const due = new GlideDateTime()
    due.setNumericValue(addDays(inspectedOn.getNumericValue(), 1).getTime())
    return due
}

// Business rule script: block opening a ride without a recent passing inspection.
export function blockOpenAfterFailedInspection(current: Ride) {
    const name = current.getDisplayValue('name')
    if (!canOpen(current)) {
        gs.addErrorMessage(`${name} can't open: no recent passing inspection.`)
        current.setAbortAction(true)
        return
    }
    gs.info(`${name} opened. Next inspection due ${nextInspectionDue(current)}`)
}

// Your Turn: true when a wait time reaches the alert threshold property.
export function isLongWait(minutes: number): boolean {
    const alertMinutes = parseInt(
        gs.getProperty('x_679488_rideops.wait_time.alert_minutes', '60'),
        10
    )
    return minutes >= alertMinutes
}
