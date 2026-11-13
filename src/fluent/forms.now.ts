import { Form, default_view } from '@servicenow/sdk/core'

// The platform saves a form layout the first time a form is opened, and columns
// added later never join it. A table that extends task even starts with task's
// layout, without its own columns. These calls set the default form of each table.
// When a later episode adds a column, it adds a line at the end of the form here.

// From the episode: the closure form.
Form({
    table: 'x_679488_rideops_closure',
    view: default_view,
    sections: [{
        caption: 'Closure',
        content: [{
            layout: 'one-column',
            elements: [
                { field: 'number', type: 'table_field' },
                { field: 'ride', type: 'table_field' },
                { field: 'reason', type: 'table_field' },
                { field: 'state', type: 'table_field' },
                { field: 'assigned_to', type: 'table_field' },
                { field: 'short_description', type: 'table_field' },
            ],
        }],
    }],
})

// The same shape for inspections and rides.
Form({
    table: 'x_679488_rideops_ride_inspection',
    view: default_view,
    sections: [{
        caption: 'Ride Inspection',
        content: [{
            layout: 'one-column',
            elements: [
                { field: 'number', type: 'table_field' },
                { field: 'ride', type: 'table_field' },
                { field: 'short_description', type: 'table_field' },
                { field: 'assigned_to', type: 'table_field' },
                { field: 'state', type: 'table_field' },
                { field: 'result', type: 'table_field' },
                { field: 'failure_reason', type: 'table_field' },
                // Your Turn (8-38)
                { field: 'severity', type: 'table_field' },
            ],
        }],
    }],
})

Form({
    table: 'x_679488_rideops_ride',
    view: default_view,
    sections: [{
        caption: 'Ride',
        content: [{
            layout: 'one-column',
            elements: [
                { field: 'name', type: 'table_field' },
                { field: 'park_zone', type: 'table_field' },
                { field: 'thrill_level', type: 'table_field' },
                { field: 'min_height', type: 'table_field' },
                { field: 'capacity', type: 'table_field' },
                { field: 'manufacturer', type: 'table_field' },
                { field: 'opened_on', type: 'table_field' },
                { field: 'ride_lead', type: 'table_field' },
                { field: 'maintenance_group', type: 'table_field' },
                { field: 'status', type: 'table_field' },
                // Your Turn (6-30)
                { field: 'wait_time', type: 'table_field' },
                // Your Turn (9-47)
                { field: 'hourly_capacity', type: 'table_field' },
            ],
        }],
    }],
})
