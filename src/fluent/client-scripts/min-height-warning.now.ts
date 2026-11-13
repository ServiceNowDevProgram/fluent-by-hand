import { ClientScript } from '@servicenow/sdk/core'

// Your Turn (7-31): warn when min height drops below 30 inches
ClientScript({
    $id: Now.ID['min_height_warning'],
    name: 'Min height warning',
    table: 'x_679488_rideops_ride',
    type: 'onChange',
    field: 'min_height',
    uiType: 'all',
    script: Now.include('./min-height-warning.client.js'),
})
