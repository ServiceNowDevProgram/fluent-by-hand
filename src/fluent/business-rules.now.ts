import { BusinessRule } from '@servicenow/sdk/core'
import { setInspectionTitle } from '../server/inspections'
import { blockOpenAfterFailedInspection } from '../server/ride-status-utils'
import { queueFailed } from '../server/inspection-events'
import { queueClosed } from '../server/ride-events'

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
    script: setInspectionTitle,
})

// Your Turn: a ride can't open if today's inspection failed.
BusinessRule({
    $id: Now.ID['block_open_after_failed_inspection'],
    name: 'Block open after failed inspection',
    table: 'x_679488_rideops_ride',
    when: 'before',
    action: ['update'],
    filterCondition: 'statusCHANGESTOopen',
    script: blockOpenAfterFailedInspection,
})

BusinessRule({
    $id: Now.ID['queue_inspection_failed'],
    name: 'Queue inspection failed',
    table: 'x_679488_rideops_ride_inspection',
    when: 'after',
    action: ['update'],
    filterCondition: 'resultCHANGESTOfail',
    script: queueFailed,
})

// Your Turn: fire ride.closed when a ride closes.
BusinessRule({
    $id: Now.ID['queue_ride_closed'],
    name: 'Queue ride closed',
    table: 'x_679488_rideops_ride',
    when: 'after',
    action: ['update'],
    filterCondition: 'statusCHANGESTOclosed',
    script: queueClosed,
})
