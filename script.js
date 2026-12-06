const buttons = document.querySelectorAll('[data-git-command]');
const command = document.querySelector('#current-command');

for (const button of buttons) {
    button.addEventListener('click', () => {
        command.textContent = button.dataset.gitCommand;
        for (const choice of buttons) {
            choice.setAttribute('aria-pressed', String(choice === button));
        }
    });
}
