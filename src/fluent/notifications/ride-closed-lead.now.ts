import { EmailNotification } from '@servicenow/sdk/core'

// Your Turn (8-39): email the ride lead when their ride closes,
// sent from the x_679488_rideops.ride.closed event (registered in events.now.ts).
EmailNotification({
    $id: Now.ID['ride_closed_lead'],
    table: 'x_679488_rideops_ride',
    name: 'Ride closed (ride lead)',
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_679488_rideops.ride.closed',
    },
    recipientDetails: {
        recipientFields: ['ride_lead'],
        // Leave this out and the build writes false, so a lead who closes
        // their own ride would get nothing.
        sendToCreator: true,
    },
    emailContent: {
        subject: '${name} is closed',
        messageHtml: `<p>Your ride \${name} just closed.</p>
<p>Zone: \${park_zone}</p>`,
    },
})
