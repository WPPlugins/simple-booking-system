jQuery(document).ready(function($) {
    $('#field-type-selector').change(function() {
        if ($(this).val() === 'select') {
            $('#options-row').show();
        } else {
            $('#options-row').hide();
        }
    });
});