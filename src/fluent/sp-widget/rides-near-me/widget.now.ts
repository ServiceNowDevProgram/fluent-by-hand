import { SPWidget } from '@servicenow/sdk/core'

// Your Turn (7-36): open rides filtered by a park zone option
export const ridesNearMe = SPWidget({
    $id: Now.ID['rides_near_me_widget'],
    name: 'Rides Near Me',
    id: 'x_679488_rideops_rides_near_me',
    serverScript: Now.include('./server.js'),
    clientScript: Now.include('./client.js'),
    htmlTemplate: Now.include('./template.html'),
    optionSchema: [
        {
            name: 'park_zone',
            label: 'Park zone',
            type: 'choice',
            section: 'Data',
            choices: [
                { label: 'Frontier', value: 'frontier' },
                { label: 'Lagoon', value: 'lagoon' },
                { label: 'Kiddieland', value: 'kiddieland' },
            ],
        },
    ],
})
