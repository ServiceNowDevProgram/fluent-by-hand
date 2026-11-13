import { Test } from '@servicenow/sdk/core'

// A ride with a passing inspection is allowed to open.
Test({
    $id: Now.ID['ride_opens_after_pass'],
    name: 'Ride opens after passing inspection',
}, (atf) => {
    const ride = atf.server.recordInsert({
        $id: Now.ID['insert_ride'],
        table: 'x_679488_rideops_ride',
        fieldValues: {
            name: 'Test Coaster',
            status: 'closed',
        },
    })
    atf.server.recordInsert({
        $id: Now.ID['insert_inspection'],
        table: 'x_679488_rideops_ride_inspection',
        fieldValues: {
            ride: ride.record_id,
            result: 'pass',
        },
    })
    atf.server.recordUpdate({
        $id: Now.ID['open_ride'],
        table: 'x_679488_rideops_ride',
        recordId: ride.record_id,
        fieldValues: { status: 'open' },
    })
    atf.server.recordValidation({
        $id: Now.ID['ride_is_open'],
        table: 'x_679488_rideops_ride',
        recordId: ride.record_id,
        fieldValues: 'status=open',
    })
})

// Your Turn: a ride with a failed inspection can't open.
Test({
    $id: Now.ID['failed_ride_stays_closed'],
    name: 'Failed ride cannot open',
}, (atf) => {
    const ride = atf.server.recordInsert({
        $id: Now.ID['insert_failed_ride'],
        table: 'x_679488_rideops_ride',
        fieldValues: {
            name: 'Test Coaster',
            status: 'closed',
        },
    })
    atf.server.recordInsert({
        $id: Now.ID['insert_failed_inspection'],
        table: 'x_679488_rideops_ride_inspection',
        fieldValues: {
            ride: ride.record_id,
            result: 'fail',
        },
    })
    atf.server.recordUpdate({
        $id: Now.ID['try_open_failed_ride'],
        table: 'x_679488_rideops_ride',
        recordId: ride.record_id,
        fieldValues: { status: 'open' },
        assert: 'record_not_updated',
    })
})

// Your Turn (9-47): the review comment was "add a test".
Test({
    $id: Now.ID['ride_keeps_hourly_capacity'],
    name: 'Ride keeps hourly capacity',
}, (atf) => {
    const ride = atf.server.recordInsert({
        $id: Now.ID['insert_capacity_ride'],
        table: 'x_679488_rideops_ride',
        fieldValues: {
            name: 'Test Coaster',
            hourly_capacity: 1200,
        },
    })
    atf.server.recordValidation({
        $id: Now.ID['capacity_is_saved'],
        table: 'x_679488_rideops_ride',
        recordId: ride.record_id,
        fieldValues: 'hourly_capacity=1200',
    })
})
