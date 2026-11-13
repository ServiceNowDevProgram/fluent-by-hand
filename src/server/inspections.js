import { gs } from '@servicenow/glide'

export function setInspectionTitle(current) {
    const ride = current.ride.getDisplayValue()
    current.short_description =
        `Daily inspection: ${ride}`
    gs.info(`Titled inspection for ${ride}`)
}
