import { UiPage } from '@servicenow/sdk/core'

// Your Turn (7-34): static park status page
UiPage({
    $id: Now.ID['park_status_page'],
    endpoint: 'x_679488_rideops_park_status.do',
    category: 'general',
    description: 'Park zone status board',
    html: Now.include('./park-status.html'),
})
