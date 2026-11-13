import { SPPage } from '@servicenow/sdk/core'
import { openRides } from '../sp-widget/open-rides/widget.now'

export const ridesPage = SPPage({
    pageId: 'x_679488_rideops_rides',
    containers: [
        {
            $id: Now.ID['rides_c'],
            rows: [
                {
                    $id: Now.ID['rides_r'],
                    columns: [
                        {
                            $id: Now.ID['rides_col'],
                            instances: [{ $id: Now.ID['rides_i'], widget: openRides }],
                        },
                    ],
                },
            ],
        },
    ],
})
