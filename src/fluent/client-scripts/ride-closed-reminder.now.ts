import { ClientScript } from '@servicenow/sdk/core'

ClientScript({
    $id: Now.ID['ride_closed_reminder'],
    name: 'Closed ride reminder',
    table: 'x_679488_rideops_ride',
    type: 'onChange',
    field: 'status',
    uiType: 'all',
    script: Now.include('./ride-closed-reminder.client.js'),
})
