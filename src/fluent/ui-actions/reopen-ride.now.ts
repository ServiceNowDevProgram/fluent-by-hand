import { UiAction } from '@servicenow/sdk/core'

UiAction({
    $id: Now.ID['reopen_ride'],
    table: 'x_679488_rideops_ride',
    name: 'Reopen Ride',
    actionName: 'reopen_ride',
    form: { showButton: true, style: 'primary' },
    showUpdate: true,
    showInsert: false,
    condition: "current.status == 'closed'",
    roles: ['x_679488_rideops.ride_ops_manager'],
    script: `current.status = 'open';
current.update();
action.setRedirectURL(current);`,
})
