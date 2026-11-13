var RideStatusUtils = Class.create();
RideStatusUtils.prototype = {
    initialize: function () {},

    // False when the ride has a failed inspection today.
    canOpen: function (ride) {
        var inspection = new GlideRecord('x_679488_rideops_ride_inspection');
        inspection.addQuery('ride', ride.getUniqueValue());
        inspection.addQuery('result', 'fail');
        inspection.addQuery('sys_created_on', '>=', gs.beginningOfToday());
        inspection.setLimit(1);
        inspection.query();
        return !inspection.hasNext();
    },

    type: 'RideStatusUtils',
};
