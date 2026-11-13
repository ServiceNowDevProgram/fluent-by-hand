(function () {
  data.zone = options.park_zone || ''
  data.rides = []
  var gr = new GlideRecord('x_679488_rideops_ride')
  gr.addQuery('status', 'open')
  if (data.zone) {
    gr.addQuery('park_zone', data.zone)
  }
  gr.orderBy('name')
  gr.query()
  while (gr.next()) {
    data.rides.push({
      name: gr.getDisplayValue('name'),
      wait: gr.getValue('wait_time'),
    })
  }
})()
