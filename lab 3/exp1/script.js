// Find every element with the class "panel"
const panels = document.querySelectorAll('.panel');

// Add a click event to each panel
panels.forEach((panel) => {
    panel.addEventListener('click', () => {

        // Remove "active" from all panels
        panels.forEach((item) => {
            item.classList.remove('active');
        });

        // Expand the panel that was clicked
        panel.classList.add('active');
    });
});