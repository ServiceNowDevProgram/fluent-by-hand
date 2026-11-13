import { UiPage } from '@servicenow/sdk/core'

UiPage({
    $id: Now.ID['shift_briefing_page'],
    endpoint: 'x_679488_rideops_shift_briefing.do',
    category: 'general',
    description: 'Opening crew checklist',
    html: Now.include('./shift-briefing.html'),
})
