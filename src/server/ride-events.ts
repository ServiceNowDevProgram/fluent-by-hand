import { gs, GlideRecord } from '@servicenow/glide'

type Ride = GlideRecord<'x_679488_rideops_ride'>

// Your Turn: fire ride.closed when a ride's status changes to closed.
export function queueClosed(current: Ride) {
    gs.eventQueue('x_679488_rideops.ride.closed', current, current.getUniqueValue(), '')
}

// Your Turn: log the ride name when ride.closed is processed.
export function onRideClosed(event: GlideRecord<'sysevent'>, current: Ride) {
    gs.info(current.getDisplayValue('name') + ' closed (event ' + event.getUniqueValue() + ')')
}
