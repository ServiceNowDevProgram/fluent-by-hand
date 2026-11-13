import { gs, GlideRecord } from '@servicenow/glide'

export function closeRide(rideId: string) {
  const ride = new GlideRecord('x_679488_rideops_ride')
  if (ride.get('sys_id', rideId)) {
    ride.status.setValue('closed')
    ride.update()
    gs.info('Closed ride ' + rideId)
  }
}
