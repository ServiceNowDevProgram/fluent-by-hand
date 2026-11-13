import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['inspection_utils'],
    name: 'InspectionUtils',
    script: Now.include('./inspection-utils.server.js'),
    description: 'Inspection helpers',
})

// Your Turn: the "can this ride open?" check, callable from any server script.
ScriptInclude({
    $id: Now.ID['ride_status_utils'],
    name: 'RideStatusUtils',
    script: Now.include('./ride-status-utils.server.js'),
    description: 'Ride status helpers',
})
