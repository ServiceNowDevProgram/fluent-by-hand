import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'
import { x_679488_rideops_ride } from '../ride.now'

// When a ride's status changes to closed, log a closure record for it.
export const rideClosedFlow = Flow(
    {
        $id: Now.ID['ride_closed_flow'],
        name: 'Ride Closed',
        // Flows run as the user who triggered them unless you say otherwise.
        runAs: 'system',
    },
    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['ride_closed_trigger'] },
        {
            table: x_679488_rideops_ride.name,
            condition: 'statusCHANGESTOclosed',
            run_flow_in: 'background',
            trigger_strategy: 'every',
        },
    ),
    (params) => {
        wfa.action(
            action.core.createRecord,
            { $id: Now.ID['create_closure'] },
            {
                table_name: 'x_679488_rideops_closure',
                values: TemplateValue({
                    ride: wfa.dataPill(params.trigger.current.sys_id, 'reference'),
                }),
            },
        )
    },
)
