import {
    Table,
    StringColumn,
    ChoiceColumn,
    IntegerColumn,
    DateColumn,
    ReferenceColumn,
} from '@servicenow/sdk/core'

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
        thrill_level: ChoiceColumn({
            label: 'Thrill level',
            choices: {
                family: { label: 'Family' },
                moderate: { label: 'Moderate' },
                extreme: { label: 'Extreme' },
            },
            dropdown: 'dropdown_with_none',
        }),
        capacity: IntegerColumn({
            label: 'Riders per cycle',
        }),
        opened_on: DateColumn({
            label: 'Opened on',
        }),
        maintenance_group: ReferenceColumn({
            label: 'Maintenance group',
            referenceTable: 'sys_user_group',
        }),
        park_zone: ChoiceColumn({
            label: 'Park zone',
            choices: {
                frontier: { label: 'Frontier' },
                lagoon: { label: 'Lagoon' },
                kiddieland: { label: 'Kiddieland' },
            },
            dropdown: 'dropdown_with_none',
        }),
        min_height: IntegerColumn({
            label: 'Min height (in)',
        }),
        status: ChoiceColumn({
            label: 'Status',
            choices: {
                open: { label: 'Open' },
                closed: { label: 'Closed' },
            },
            default: 'closed',
            dropdown: 'dropdown_without_none',
        }),
        ride_lead: ReferenceColumn({
            label: 'Ride lead',
            referenceTable: 'sys_user',
        }),
        // Your Turn (6-30): current wait in minutes.
        wait_time: IntegerColumn({
            label: 'Wait time (min)',
        }),
        // Your Turn (9-47): the agent's column, after review (mandatory removed,
        // since the seeded rides have no value for it).
        hourly_capacity: IntegerColumn({
            label: 'Riders per hour',
        }),
    },
})
