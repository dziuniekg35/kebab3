document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItemsToFilter = document.querySelectorAll('.menu-section .menu-category, .menu-section .menu-special, .menu-section .menu-extras');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Zmiana aktywnego przycisku
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            menuItemsToFilter.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });
});