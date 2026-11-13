function onChange(control, oldValue, newValue, isLoading) {
    if (isLoading) return
    g_form.hideFieldMsg('min_height', true)
    if (newValue !== '' && parseInt(newValue, 10) < 30) {
        g_form.showFieldMsg('min_height',
            'Min height is under 30 inches. Double-check the ride spec.', 'warning')
    }
}
