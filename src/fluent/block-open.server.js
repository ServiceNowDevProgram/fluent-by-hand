(function executeRule(current, previous) {
    if (!new RideStatusUtils().canOpen(current)) {
        gs.addErrorMessage(
            current.getDisplayValue() + " can't open: today's inspection failed.");
        current.setAbortAction(true);
    }
})(current, previous);
