function onChange(control, oldValue, newValue, isLoading) {
    if (isLoading) return
    if (newValue === 'closed') {
        g_form.showFieldMsg('status', 'Log a closure record.', 'info')
    }
}
