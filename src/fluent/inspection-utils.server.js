var InspectionUtils = Class.create();
InspectionUtils.prototype = {
    initialize: function () {},

    titleFor: function (inspection) {
        return 'Daily inspection: ' +
            inspection.ride.getDisplayValue();
    },

    type: 'InspectionUtils',
};
