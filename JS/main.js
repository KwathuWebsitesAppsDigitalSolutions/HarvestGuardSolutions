
document.addEventListener('DOMContentLoaded', function () {

    const actionPopup = document.getElementById('actionPopup');
    const openAction = document.getElementById('openAction');
    const closeAction = document.getElementById('closeAction');

    // Check whether all popup elements exist
    if (!actionPopup || !openAction || !closeAction) {
        console.error('Popup elements not found. Check your HTML IDs.');
        return;
    }

    // Open popup
    openAction.addEventListener('click', function (e) {
        e.preventDefault();

        actionPopup.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close popup
    function closePopup() {
        actionPopup.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeAction.addEventListener('click', closePopup);

    // Close when clicking outside the popup
    actionPopup.addEventListener('click', function (e) {
        if (e.target === actionPopup) {
            closePopup();
        }
    });

    // Close using Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && actionPopup.classList.contains('active')) {
            closePopup();
        }
    });

});
