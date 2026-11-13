import { SPPage } from '@servicenow/sdk/core'
import { ridesNearMe } from '../sp-widget/rides-near-me/widget.now'

// Your Turn (7-36): a page with the Rides Near Me widget set to the lagoon zone
export const ridesNearMePage = SPPage({
    pageId: 'x_679488_rideops_rides_near_me',
    containers: [
        {
            $id: Now.ID['near_me_c'],
            rows: [
                {
                    $id: Now.ID['near_me_r'],
                    columns: [
                        {
                            $id: Now.ID['near_me_col'],
                            instances: [
                                {
                                    $id: Now.ID['near_me_i'],
                                    widget: ridesNearMe,
                                    widgetParameters: { park_zone: 'lagoon' },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
})
