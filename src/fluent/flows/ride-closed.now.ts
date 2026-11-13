import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'
import { x_679488_rideops_ride } from '../ride.now'

// When a ride's status changes to closed, log a closure record for it,
// then assign the closure to the ride lead (or warn when there isn't one).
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
        const closure = wfa.action(
            action.core.createRecord,
            { $id: Now.ID['create_closure'] },
            {
                table_name: 'x_679488_rideops_closure',
                values: TemplateValue({
                    ride: wfa.dataPill(params.trigger.current.sys_id, 'reference'),
                }),
            },
        )

        wfa.flowLogic.if(
            {
                $id: Now.ID['has_ride_lead'],
                condition: `${wfa.dataPill(
                    params.trigger.current.ride_lead,
                    'reference',
                )}ISNOTEMPTY`,
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID['assign_closure'] },
                    {
                        table_name: 'x_679488_rideops_closure',
                        record: wfa.dataPill(closure.record, 'reference'),
                        values: TemplateValue({
                            assigned_to: wfa.dataPill(
                                params.trigger.current.ride_lead,
                                'reference',
                            ),
                        }),
                    },
                )
            },
        )
        wfa.flowLogic.else({ $id: Now.ID['no_ride_lead'] }, () => {
            wfa.action(
                action.core.log,
                { $id: Now.ID['log_no_lead'] },
                {
                    log_level: 'warn',
                    log_message: 'Closed ride has no lead',
                },
            )
        })
    },
)
