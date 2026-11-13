(function () {
  data.rides = []
  var gr = new GlideRecord('x_679488_rideops_ride')
  gr.addQuery('status', 'open')
  gr.orderBy('name')
  gr.setLimit(parseInt(options.max_rides, 10) || 10)
  gr.query()
  while (gr.next()) {
    data.rides.push({
      name: gr.getDisplayValue('name'),
      wait: gr.getValue('wait_time'),
    })
  }
})()
