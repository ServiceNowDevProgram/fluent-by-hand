import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'
import { rideDowntime } from '../catalog/ride-downtime.now'

// Fulfillment for the Request ride downtime catalog item.
export const rideDowntimeFlow = Flow(
    {
        $id: Now.ID['ride_downtime_flow'],
        name: 'Ride Downtime Request',
    },
    wfa.trigger(
        trigger.application.serviceCatalog,
        { $id: Now.ID['ride_downtime_trigger'] },
        { run_flow_in: 'background' },
    ),
    (params) => {
        wfa.action(
            action.core.getCatalogVariables,
            { $id: Now.ID['get_downtime_variables'] },
            {
                requested_item: wfa.dataPill(params.trigger.request_item, 'reference'),
                template_catalog_item: `${rideDowntime}`,
            },
        )
        wfa.action(
            action.core.log,
            { $id: Now.ID['log_downtime_request'] },
            {
                log_level: 'info',
                log_message: `Downtime requested: ${wfa.dataPill(params.trigger.request_item.number, 'string')}`,
            },
        )
    },
)
