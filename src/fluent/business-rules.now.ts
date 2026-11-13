import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['block_negative_height'],
    name: 'Block negative min height',
    table: 'x_679488_rideops_ride',
    when: 'before',
    action: ['insert', 'update'],
    filterCondition: 'min_height<0',
    abortAction: true,
    addMessage: true,
    message: "Min height can't be negative.",
})

BusinessRule({
    $id: Now.ID['inspection_title'],
    name: 'Set inspection title',
    table: 'x_679488_rideops_ride_inspection',
    when: 'before',
    action: ['insert'],
    script: Now.include('./inspection-title.server.js'),
})

// Your Turn: a ride can't open if today's inspection failed.
BusinessRule({
    $id: Now.ID['block_open_after_failed_inspection'],
    name: 'Block open after failed inspection',
    table: 'x_679488_rideops_ride',
    when: 'before',
    action: ['update'],
    filterCondition: 'statusCHANGESTOopen',
    script: Now.include('./block-open.server.js'),
})
