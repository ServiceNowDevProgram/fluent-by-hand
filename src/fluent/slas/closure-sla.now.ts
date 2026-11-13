import { Sla } from '@servicenow/sdk/core'

// Your Turn (8-41): a closed ride should be back open within four hours.
export const closureSla = Sla({
    $id: Now.ID['reopen_within_4h'],
    name: 'Reopen within 4 hours',
    table: 'x_679488_rideops_closure',
    type: 'SLA',
    target: 'resolution',
    duration: Duration({ hours: 4 }),
    scheduleSource: 'no_schedule',
    conditions: {
        start: 'active=true',
        stop: 'active=false',
    },
})
