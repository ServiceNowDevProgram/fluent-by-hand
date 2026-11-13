(function executeRule(current, previous) {
    current.short_description =
        new InspectionUtils().titleFor(current);
})(current, previous);
