import { EmailNotification } from '@servicenow/sdk/core'

// Email the inspector when an inspection is assigned to them.
EmailNotification({
    $id: Now.ID['inspection_assigned'],
    table: 'x_679488_rideops_ride_inspection',
    name: 'Inspection assigned',
    triggerConditions: {
        onRecordInsert: true,
        onRecordUpdate: true,
        condition: 'assigned_toVALCHANGES^assigned_toISNOTEMPTY',
    },
    recipientDetails: {
        recipientFields: ['assigned_to'],
        sendToCreator: false,
    },
    emailContent: {
        subject: 'Inspection ${number} is yours',
        messageHtml: '<p>${ride.name} needs an inspection.</p>',
    },
})
