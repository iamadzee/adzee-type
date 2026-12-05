function updateZoneButtons() {
    const unlocked = parseInt(localStorage.getItem('userZone')) || 1;
    const buttons = document.querySelectorAll('#buttons button');
    buttons.forEach((button, index) => {
        if (index < unlocked) {
            button.disabled = false;
        } else {
            button.disabled = true;
        }
    });
}
document.addEventListener('DOMContentLoaded', () => {
    const text = 'the quick brown fox jumps over the lazy dog sphinx of black quartz judge my vow pack my box with five dozen liquor jugs how vexingly quick daft zebras jump the five boxing wizards jump quickly waltz bad nymph for quick jigs vex bright vixens jump dozy fowl quack quick zephyrs blow vexing daft jim sphinx of black quartz judge my vow the quick brown fox jumps over the lazy dog pack my box with five dozen liquor jugs'
    const root = document.getElementById('root');
    const spans = [];
    const STORAGE_KEY = 'not-first-timer';

    const first_timer = document.getElementById('first-timer');
    if (localStorage.getItem(STORAGE_KEY) !== null) {
        first_timer.hidden = true;
        updateZoneButtons();
    }
    else {
        root.hidden = true;
    }
    document.getElementById('start-calibaration').addEventListener('click', () => {
        let startTime = null;
        let timerInterval = null;
        let isFinished = null;
        let cursor = 0;

        document.getElementById('first-timer-intro').hidden = true;
        document.getElementById('calibration-content').hidden = false;
        for (const char of text) {
            const span =document.createElement('span');
            span.textContent = char;
            document.getElementById('calibration-test').appendChild(span);
            spans.push(span);
        }
        spans[0].classList.add('current');
        document.addEventListener('keydown', (e) => {
            if (isFinished) return;
            if (e.key.length === 1 && e.key !== 'Backspace') {
                spans[cursor].classList.remove('current');
                if (e.key == text[cursor]) {
                    spans[cursor].classList.add('correct');
                }
                else {
                    spans[cursor].classList.add('incorrect');
                }
                cursor++;
                spans[cursor].classList.add('current');
                if (startTime === null) {
                    startTime = performance.now();
                    timerInterval = setInterval(() => {
                        const elapsed = (performance.now() - startTime) / 1000;
                        const remaining = Math.max(0,15 - elapsed);
                        document.getElementById('calibration-timer').textContent = remaining.toFixed(1);
                        if (remaining <= 0) {
                            clearInterval(timerInterval);
                            isFinished = true;
                                        
                const correct = document.querySelectorAll('#calibration-test .correct');
                const incorrect = document.querySelectorAll('#calibration-test .incorrect');
                const total = correct.length + incorrect.length;
                const accuracy = total > 0 ? Math.round((correct.length /total) *100) : 0;
                const rawWPM = (total/ 5) * 4
                const trueWPM = Math.round((correct.length/ 5) * 4)
                document.querySelector('#calibration-accuracy span').textContent = accuracy;
                document.querySelector('#calibration-raw-wpm span').textContent = rawWPM;
                document.querySelector('#calibration-true-wpm span').textContent = trueWPM;
                if (trueWPM < 40) {
                    document.querySelector('#calibration-zones span').textContent = '1- Beginner';
                }
                else if (trueWPM < 60) {
                    document.querySelector('#calibration-zones span').textContent = '2- Novice';
                }
                else if (trueWPM < 90) {
                    document.querySelector('#calibration-zones span').textContent = '3- Intermediate';
                }
                else if (trueWPM < 120) {
                    document.querySelector('#calibration-zones span').textContent = '4- Advanced';
                }
                else {
                    document.querySelector('#calibration-zones span').textContent = '5- Expert';
                }
                document.querySelector('#calibration-accuracy').hidden = false;
                document.querySelector('#calibration-raw-wpm').hidden = false;
                document.querySelector('#calibration-true-wpm').hidden = false;
                document.querySelector('#calibration-zones').hidden = false;
                document.querySelector('#continue').hidden = false;
                document.querySelector('#calibration-test').hidden = true;
                document.querySelector('#calibration-timer').hidden = true;

            
                        }
                    }, 100);
                    isFinished = false;
                }
            }
            else if (e.key === 'Backspace') {
                if (e.ctrlKey) {
                    if (spans[cursor]) spans[cursor].classList.remove('current');
                    while (cursor > 0) {
                        cursor--;
                        spans[cursor].classList.remove('correct');
                        spans[cursor].classList.remove('incorrect');
                        spans[cursor].classList.remove('current');
                        if (cursor === 0 || /\s/.test(text[cursor - 1])) break;
                    }
                    if (spans[cursor]) spans[cursor].classList.add('current');
                }
                else if (cursor > 0) {
                    cursor--;
                    spans[cursor].classList.remove('correct');
                    spans[cursor].classList.remove('incorrect');
                    spans[cursor].classList.add('current');
                }
            }


        });
    });
    document.getElementById('continue').addEventListener('click', function() {
        localStorage.setItem('userZone', parseInt(document.querySelector('#calibration-zones span').textContent[0]));
        localStorage.setItem('not-first-timer', 'true');
        updateZoneButtons();
        document.getElementById('first-timer').hidden = true;
        document.getElementById('root').hidden = false;
    });
    document.getElementById('recalibrate').addEventListener('click', function() {
        localStorage.removeItem('userZone');
        localStorage.removeItem('not-first-timer');
        location.reload();
    });
    if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js');
}

});