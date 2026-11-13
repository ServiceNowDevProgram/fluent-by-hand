import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'
import { x_679488_rideops_ride_inspection } from '../ride-inspection.now'

// Your Turn (8-37): when an inspection's result changes to fail, log its number.
// Your Turn (8-38): branch on severity. Minor failures email the ride lead,
// major ones close the ride (which fires the Ride Closed flow).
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

        wfa.flowLogic.if(
            {
                $id: Now.ID['minor_failure'],
                condition: `${wfa.dataPill(params.trigger.current.severity, 'choice')}=minor`,
            },
            () => {
                wfa.action(
                    action.core.sendEmail,
                    { $id: Now.ID['email_ride_lead'] },
                    {
                        ah_to: `${wfa.dataPill(params.trigger.current.ride.ride_lead.email, 'string')}`,
                        ah_subject: `Minor inspection failure: ${wfa.dataPill(params.trigger.current.number, 'string')}`,
                        ah_body: 'A ride inspection failed with minor severity. Check the inspection for details.',
                        record: wfa.dataPill(params.trigger.current, 'reference'),
                        table_name: 'x_679488_rideops_ride_inspection',
                    },
                )
            },
        )
        wfa.flowLogic.elseIf(
            {
                $id: Now.ID['major_failure'],
                condition: `${wfa.dataPill(params.trigger.current.severity, 'choice')}=major`,
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID['close_ride'] },
                    {
                        table_name: 'x_679488_rideops_ride',
                        record: wfa.dataPill(params.trigger.current.ride, 'reference'),
                        values: TemplateValue({
                            status: 'closed',
                        }),
                    },
                )
            },
        )
    },
)
