import { Table, ReferenceColumn, ChoiceColumn, StringColumn } from '@servicenow/sdk/core'
import { x_679488_rideops_ride } from './ride.now'

export const x_679488_rideops_ride_inspection = Table({
    name: 'x_679488_rideops_ride_inspection',
    label: 'Ride Inspection',
    extends: 'task',
    audit: true,
    allowWebServiceAccess: true,
    autoNumber: {
        prefix: 'INSP',
        number: 1000,
        numberOfDigits: 7,
    },
    schema: {
        ride: ReferenceColumn({
            label: 'Ride',
            referenceTable: x_679488_rideops_ride.name,
            mandatory: true,
        }),
        result: ChoiceColumn({
            label: 'Result',
            choices: {
                pass: { label: 'Pass' },
                fail: { label: 'Fail' },
            },
            dropdown: 'dropdown_with_none',
        }),
        failure_reason: StringColumn({
            label: 'Failure reason',
            maxLength: 255,
        }),
        // Your Turn (8-38): how bad a failure is.
        severity: ChoiceColumn({
            label: 'Severity',
            choices: {
                minor: { label: 'Minor' },
                major: { label: 'Major' },
            },
            dropdown: 'dropdown_with_none',
        }),
    },
})
