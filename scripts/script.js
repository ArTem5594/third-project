const buttons = document.querySelectorAll('.header__theme-menu-button');
const root = document.documentElement;

const themes = {
    light: 'theme-light',
    dark: 'theme-dark',
    auto: 'theme_auto'
};

const themeClasses = Object.values(themes);
const activeClass = 'header__theme-menu-button_active';


function setTheme(button) {
    const theme = themes[button.dataset.theme];

    if (!theme) return;

    root.classList.remove(...themeClasses);
    root.classList.add(theme);

    buttons.forEach((item) => {
        const active = item === button;

        item.classList.toggle(activeClass, active);
        item.disabled = active;
        item.setAttribute('aria-pressed', String(active));
    });
}

buttons.forEach((button) => {
    button.addEventListener('click', () => setTheme(button));
});


const initialButton = [...buttons].find((button) =>
    button.classList.contains(activeClass)
);

if (initialButton) setTheme(initialButton);