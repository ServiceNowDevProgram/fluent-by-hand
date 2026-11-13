import { UiAction } from '@servicenow/sdk/core'

// Your Turn (7-33): one-click Emergency Stop for open rides
UiAction({
    $id: Now.ID['emergency_stop'],
    table: 'x_679488_rideops_ride',
    name: 'Emergency Stop',
    actionName: 'emergency_stop',
    form: { showButton: true, style: 'destructive' },
    showUpdate: true,
    showInsert: false,
    condition: "current.status == 'open'",
    roles: ['x_679488_rideops.ride_ops_manager'],
    script: `current.status = 'closed';
current.update();
action.setRedirectURL(current);`,
})
