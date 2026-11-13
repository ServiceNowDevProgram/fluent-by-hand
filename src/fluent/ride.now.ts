import { Table, StringColumn } from '@servicenow/sdk/core'

export const x_679488_rideops_ride = Table({
    name: 'x_679488_rideops_ride',
    label: 'Ride',
    display: 'name',
    schema: {
        name: StringColumn({
            label: 'Name',
            mandatory: true,
        }),
        manufacturer: StringColumn({
            label: 'Manufacturer',
            maxLength: 100,
        }),
    },
})
