import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'
import { x_679488_rideops_ride_inspection } from '../ride-inspection.now'

// Your Turn (8-37): when an inspection's result changes to fail, log its number.
export const inspectionFailedFlow = Flow(
    {
        $id: Now.ID['inspection_failed_flow'],
        name: 'Inspection Failed',
        // Flows run as the user who triggered them unless you say otherwise.
        runAs: 'system',
    },
    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['inspection_failed_trigger'] },
        {
            table: x_679488_rideops_ride_inspection.name,
            condition: 'resultCHANGESTOfail',
            run_flow_in: 'background',
            trigger_strategy: 'every',
        },
    ),
    (params) => {
        wfa.action(
            action.core.log,
            { $id: Now.ID['log_failed_inspection'] },
            {
                log_level: 'warn',
                log_message: `Inspection ${wfa.dataPill(params.trigger.current.number, 'string')} failed`,
            },
        )
    },
)
