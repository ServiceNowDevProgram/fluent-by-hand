(function executeRule(current, previous) {
    var inspection = new GlideRecord('x_679488_rideops_ride_inspection');
    inspection.addQuery('ride', current.getUniqueValue());
    inspection.addQuery('result', 'fail');
    inspection.addQuery('sys_created_on', '>=', gs.beginningOfToday());
    inspection.setLimit(1);
    inspection.query();
    if (inspection.next()) {
        gs.addErrorMessage(
            current.getDisplayValue() + " can't open: today's inspection failed.");
        current.setAbortAction(true);
    }
})(current, previous);
