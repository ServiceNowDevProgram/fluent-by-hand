import { SPWidget } from '@servicenow/sdk/core'

export const openRides = SPWidget({
    $id: Now.ID['open_rides_widget'],
    name: 'Open Rides',
    id: 'x_679488_rideops_open_rides',
    serverScript: Now.include('./server.js'),
    clientScript: Now.include('./client.js'),
    htmlTemplate: Now.include('./template.html'),
    customCss: Now.include('./styles.scss'),
    optionSchema: [
        { name: 'max_rides', label: 'Max rides', type: 'integer', section: 'Data', defaultValue: 10 },
    ],
})
