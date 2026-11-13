import { gs, GlideRecord }
  from '@servicenow/glide'

type Inspection =
  GlideRecord<'x_679488_rideops_ride_inspection'>

export function setInspectionTitle(
  current: Inspection,
) {
  const ride = current.ride.getDisplayValue()
  current.short_description.setValue(
    `Daily inspection: ${ride}`)
  gs.info(`Titled inspection for ${ride}`)
}
