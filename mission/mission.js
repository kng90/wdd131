
const themeSelector = document.getElementById('theme');
const bodyElement = document.body;
const logoImage = document.getElementById('logo');

themeSelector.addEventListener('change', changeTheme);

function changeTheme() {
    if (themeSelector.value === 'dark') {
        bodyElement.classList.add('dark');
        logoImage.src = 'byui-logo_white.png';
    } else {
        bodyElement.classList.remove('dark');
        logoImage.src = 'byui-logo.png';
    }
}

changeTheme();