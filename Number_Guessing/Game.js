document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('guessSlider');
    const attemptCountText = document.getElementById('attemptCount');
    const resultMessageText = document.getElementById('resultMessage');
    const circles = document.querySelectorAll('.circle');
    const maxAttempts = 6;
    let attempts = 0;

    // Generate a random number between 1 and 10
    const correctNumber = Math.floor(Math.random() * 10) + 1;

    slider.addEventListener('change', () => {
        if (attempts >= maxAttempts) {
            return;
        }

        const guessedNumber = parseInt(slider.value);
        attempts++;

        const guessedCircle = document.getElementById(`circle-${guessedNumber}`);

        if (guessedNumber === correctNumber) {
            guessedCircle.classList.add('green');
            resultMessageText.textContent = `You Win! Correct number guessed in ${attempts} attempts!`;
            slider.disabled = true;
            attemptCountText.textContent = `Attempt No. ${attempts}`;
        } else {
            if (guessedNumber < correctNumber) {
                guessedCircle.classList.add('yellow');
            } else {
                guessedCircle.classList.add('red');
            }
            
            attemptCountText.textContent = `Attempt No. ${attempts}`;

            if (attempts >= maxAttempts) {
                resultMessageText.textContent = `Game Over! The correct number was ${correctNumber}. Better Luck Next Time!`;
                slider.disabled = true;
            }
        }
    });
});