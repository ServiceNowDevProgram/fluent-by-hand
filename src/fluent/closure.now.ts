import { Table, ReferenceColumn, ChoiceColumn } from '@servicenow/sdk/core'
import { x_679488_rideops_ride } from './ride.now'

export const x_679488_rideops_closure = Table({
    name: 'x_679488_rideops_closure',
    label: 'Closure',
    extends: 'task',
    audit: true,
    allowWebServiceAccess: true,
    autoNumber: {
        prefix: 'CLS',
        number: 1000,
        numberOfDigits: 7,
    },
    schema: {
        ride: ReferenceColumn({
            label: 'Ride',
            referenceTable: x_679488_rideops_ride.name,
            mandatory: true,
        }),
        reason: ChoiceColumn({
            label: 'Reason',
            choices: {
                weather: { label: 'Weather' },
                mechanical: { label: 'Mechanical' },
                inspection: { label: 'Failed inspection' },
            },
        }),
    },
})
