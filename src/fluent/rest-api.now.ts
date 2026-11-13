import { RestApi } from '@servicenow/sdk/core'
import { getRide, getWaitTimes } from '../server/ride-api'

RestApi({
    $id: Now.ID['ride_api'],
    name: 'Ride Ops API',
    serviceId: 'rides',
    routes: [
        {
            $id: Now.ID['ride_api_get'],
            method: 'GET',
            path: '/{id}',
            script: getRide,
            version: 1,
        },
        // Your Turn
        {
            $id: Now.ID['ride_api_wait_times'],
            method: 'GET',
            path: '/wait-times',
            script: getWaitTimes,
            version: 1,
        },
    ],
    versions: [
        { $id: Now.ID['ride_api_v1'],
          version: 1, isDefault: true },
    ],
})
