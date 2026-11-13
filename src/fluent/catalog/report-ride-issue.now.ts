import { CatalogItem, ReferenceVariable, MultiLineTextVariable } from '@servicenow/sdk/core'
import { serviceCatalog, rideOpsCategory, rideOpsUsers } from './ride-downtime.now'

// Your Turn (8-40): report a ride issue from the Service Catalog.
export const reportRideIssue = CatalogItem({
    $id: Now.ID['report_ride_issue_item'],
    name: 'Report a ride issue',
    shortDescription: 'Tell Ride Ops something is wrong with a ride',
    catalogs: [serviceCatalog],
    categories: [rideOpsCategory],
    availableFor: [rideOpsUsers],
    variables: {
        ride: ReferenceVariable({
            question: 'Which ride?',
            referenceTable: 'x_679488_rideops_ride',
            mandatory: true,
            order: 100,
        }),
        description: MultiLineTextVariable({
            question: 'What happened?',
            mandatory: true,
            order: 200,
        }),
    },
})
