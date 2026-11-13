import { GlideRecordSecure } from '@servicenow/glide'
import { RESTAPIRequest, RESTAPIResponse } from '@servicenow/glide/sn_ws_int'

// GET /api/x_679488_rideops/rides/{id}
export function getRide(
    request: RESTAPIRequest,
    response: RESTAPIResponse
) {
    const ride = new GlideRecordSecure('x_679488_rideops_ride')
    if (!ride.get('sys_id', request.pathParams.id)) {
        response.setStatus(404)
        return
    }
    response.setBody({
        name: ride.name.toString(),
        status: ride.status.toString(),
    })
}

// Your Turn: GET /api/x_679488_rideops/rides/wait-times
export function getWaitTimes(
    request: RESTAPIRequest,
    response: RESTAPIResponse
) {
    const ride = new GlideRecordSecure('x_679488_rideops_ride')
    ride.addQuery('status', 'open')
    ride.orderBy('name')
    ride.query()
    const rides = []
    while (ride.next()) {
        rides.push({
            name: ride.name.toString(),
            wait_time: parseInt(ride.wait_time.toString(), 10) || 0,
            hourly_capacity: parseInt(ride.hourly_capacity.toString(), 10) || 0,
        })
    }
    response.setBody(rides)
}
