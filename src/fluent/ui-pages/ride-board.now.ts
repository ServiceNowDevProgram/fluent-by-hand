import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import ridePage from '../../client/index.html'

UiPage({
    $id: Now.ID['ride-board-page'],
    endpoint: 'x_679488_rideops_ride_board.do',
    description: 'Ride Ops ride board',
    category: 'general',
    html: ridePage,
    direct: true,
})
