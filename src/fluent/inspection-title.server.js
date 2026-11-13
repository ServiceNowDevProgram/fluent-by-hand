(function executeRule(current, previous) {
    current.short_description =
        'Daily inspection: ' +
        current.ride.getDisplayValue();
})(current, previous);
