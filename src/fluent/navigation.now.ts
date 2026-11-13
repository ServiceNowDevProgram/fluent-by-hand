import { List, default_view, ApplicationMenu, Record } from '@servicenow/sdk/core'

List({
    table: 'x_679488_rideops_ride',
    view: default_view,
    columns: ['name', 'park_zone', 'status', 'min_height', 'ride_lead'],
})

export const rideOpsMenu = ApplicationMenu({
    $id: Now.ID['ride_ops_menu'],
    title: 'Ride Ops',
    active: true,
})

Record({
    $id: Now.ID['module_open_rides'],
    table: 'sys_app_module',
    data: {
        title: 'Open Rides',
        application: rideOpsMenu,
        link_type: 'LIST',
        name: 'x_679488_rideops_ride',
        filter: 'status=open',
        order: 100,
        active: true,
    },
})

// Your Turn: one LIST module per table, after Open Rides.
Record({
    $id: Now.ID['module_rides'],
    table: 'sys_app_module',
    data: {
        title: 'Rides',
        application: rideOpsMenu,
        link_type: 'LIST',
        name: 'x_679488_rideops_ride',
        order: 200,
        active: true,
    },
})

Record({
    $id: Now.ID['module_inspections'],
    table: 'sys_app_module',
    data: {
        title: 'Inspections',
        application: rideOpsMenu,
        link_type: 'LIST',
        name: 'x_679488_rideops_ride_inspection',
        order: 300,
        active: true,
    },
})

Record({
    $id: Now.ID['module_closures'],
    table: 'sys_app_module',
    data: {
        title: 'Closures',
        application: rideOpsMenu,
        link_type: 'LIST',
        name: 'x_679488_rideops_closure',
        order: 400,
        active: true,
    },
})
