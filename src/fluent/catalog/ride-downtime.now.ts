import {
    CatalogItem,
    Record,
    ReferenceVariable,
    DateTimeVariable,
    MultiLineTextVariable,
} from '@servicenow/sdk/core'

// Service Catalog (sc_catalog), out of box
export const serviceCatalog =
    'e0d08b13c3330100c8b837659bba8fb4'

// A Ride Ops category, so Ride Ops items don't land loose in the catalog.
export const rideOpsCategory = Record({
    $id: Now.ID['ride_ops_category'],
    table: 'sc_category',
    data: {
        title: 'Ride Ops',
        description: 'Requests for the Ride Ops team',
        sc_catalog: serviceCatalog,
        active: true,
    },
})

// Only users with a Ride Ops role can see Ride Ops catalog items.
export const rideOpsUsers = Record({
    $id: Now.ID['ride_ops_user_criteria'],
    table: 'user_criteria',
    data: {
        name: 'Ride Ops users',
        active: true,
        role: [
            Now.ref('sys_user_role', { name: 'x_679488_rideops.ride_inspector' }),
            Now.ref('sys_user_role', { name: 'x_679488_rideops.ride_ops_manager' }),
        ],
    },
})

export const rideDowntime = CatalogItem({
    $id: Now.ID['ride_downtime_item'],
    name: 'Request ride downtime',
    shortDescription: 'Take a ride offline',
    catalogs: [serviceCatalog],
    categories: [rideOpsCategory],
    availableFor: [rideOpsUsers],
    variables: {
        ride: ReferenceVariable({
            question: 'Which ride?',
            referenceTable: 'x_679488_rideops_ride',
            mandatory: true,
            order: 100,
        }),
        start_time: DateTimeVariable({
            question: 'Starting when?',
            mandatory: true,
            order: 200,
        }),
        reason: MultiLineTextVariable({
            question: 'Why?',
            order: 300,
        }),
    },
    flow: Now.ref(
        'sys_hub_flow',
        'ride_downtime_flow',
    ),
})
