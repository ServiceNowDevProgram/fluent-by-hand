var RideStatusUtils = Class.create();
RideStatusUtils.prototype = {
    initialize: function () {},

    // Thin bridge: the logic lives in src/server/ride-status-utils.js.
    canOpen: function (ride) {
        var mod = require('x_679488_rideops/ride-ops/0.0.1/src/server/ride-status-utils.js');
        return mod.canOpen(ride);
    },

    type: 'RideStatusUtils',
};
