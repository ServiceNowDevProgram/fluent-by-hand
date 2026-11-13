import { Sla } from '@servicenow/sdk/core'

// An inspection has two hours, wall-clock, from opening to done.
export const inspectionSla = Sla({
    $id: Now.ID['inspection_within_2h'],
    name: 'Inspection within 2 hours',
    table: 'x_679488_rideops_ride_inspection',
    type: 'SLA',
    target: 'resolution',
    duration: Duration({ hours: 2 }),
    scheduleSource: 'no_schedule',
    conditions: {
        start: 'active=true',
        stop: 'active=false',
    },
})
