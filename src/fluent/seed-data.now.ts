import { Record } from '@servicenow/sdk/core'

// Ride lead for the demo rides: Abel Tuter (abel.tuter), a user in the demo data on every PDI.
const rideLead = '62826bf03710200044e0bfc8bcbe5df1'

export const teacups = Record({
    $id: Now.ID['ride_teacups'],
    $meta: { installMethod: 'demo' },
    table: 'x_679488_rideops_ride',
    data: {
        name: 'Spinning Teacups',
        park_zone: 'kiddieland',
        min_height: 36,
        status: 'open',
        wait_time: 10,
        ride_lead: rideLead,
    },
})

export const teacupsStorm = Record({
    $id: Now.ID['closure_teacups_storm'],
    $meta: { installMethod: 'demo' },
    table: 'x_679488_rideops_closure',
    data: {
        number: 'CLS0000001',
        ride: teacups,
        reason: 'weather',
        short_description: 'Lightning nearby',
    },
})

// Your Turn: the rest of the five demo rides, kiddie coaster to drop tower.
export const kiddieCoaster = Record({
    $id: Now.ID['ride_kiddie_coaster'],
    $meta: { installMethod: 'demo' },
    table: 'x_679488_rideops_ride',
    data: {
        name: 'Kiddie Coaster',
        park_zone: 'kiddieland',
        min_height: 36,
        status: 'open',
        wait_time: 15,
        ride_lead: rideLead,
    },
})

export const logFlume = Record({
    $id: Now.ID['ride_log_flume'],
    $meta: { installMethod: 'demo' },
    table: 'x_679488_rideops_ride',
    data: {
        name: 'Log Flume',
        park_zone: 'lagoon',
        min_height: 42,
        status: 'open',
        wait_time: 45,
        ride_lead: rideLead,
    },
})

export const mineTrain = Record({
    $id: Now.ID['ride_mine_train'],
    $meta: { installMethod: 'demo' },
    table: 'x_679488_rideops_ride',
    data: {
        name: 'Runaway Mine Train',
        park_zone: 'frontier',
        min_height: 44,
        status: 'closed',
        wait_time: 0,
        ride_lead: rideLead,
    },
})

export const dropTower = Record({
    $id: Now.ID['ride_drop_tower'],
    $meta: { installMethod: 'demo' },
    table: 'x_679488_rideops_ride',
    data: {
        name: 'Drop Tower',
        park_zone: 'frontier',
        min_height: 52,
        status: 'open',
        wait_time: 30,
        ride_lead: rideLead,
    },
})
