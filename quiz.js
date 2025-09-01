    // ...existing code...
// quiz.js

document.addEventListener('DOMContentLoaded', function() {
    // Plot the line y = 2x + 10 using Plotly for question 1
    var x1 = [-10, 10];
    var y1 = x1.map(function(val) { return 2 * val + 10; });
    var trace1 = {
        x: x1,
        y: y1,
        mode: 'lines',
        type: 'scatter',
        line: {color: 'blue'},
        hoverinfo: 'none',
        showlegend: false
    };
    Plotly.newPlot('plot1', [trace1], {
        margin: { t: 10 },
        xaxis: { title: 'x', zeroline: false, range: [-10, 10] },
        yaxis: { title: 'y', zeroline: false, range: [-10, 30] },
        width: 400,
        height: 300
    }, {displayModeBar: false});

    // Plot the line x = 5 for question 2
    var y2 = [-10, 30];
    var x2 = y2.map(function() { return 5; });
    var trace2 = {
        x: x2,
        y: y2,
        mode: 'lines',
        type: 'scatter',
        line: {color: 'blue'},
        hoverinfo: 'none',
        showlegend: false
    };
    Plotly.newPlot('plot2', [trace2], {
        margin: { t: 10 },
        xaxis: { title: 'x', zeroline: false, range: [-10, 10] },
        yaxis: { title: 'y', zeroline: false, range: [-10, 30] },
        width: 400,
        height: 300
    }, {displayModeBar: false});

    const form = document.getElementById('quiz-form');
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        // Show solutions

        // Calculate score and show correct/incorrect
        let score = 0;
        // Question 1: correct answer is 'positive'
        const q1 = form.elements['q1'];
        const sol1 = document.getElementById('solution-1');
        if (q1 && q1.value === 'positive') {
            score++;
            sol1.textContent = 'Correct';
            sol1.style.color = 'green';
        } else {
            sol1.textContent = 'Incorrect. The correct answer is Positive';
            sol1.style.color = 'red';
        }
        sol1.classList.remove('hidden');

        // Question 2: correct answer is 'undefined'
        const q2 = form.elements['q2'];
        const sol2 = document.getElementById('solution-2');
        if (q2 && q2.value === 'undefined') {
            score++;
            sol2.textContent = 'Correct';
            sol2.style.color = 'green';
        } else {
            sol2.textContent = 'Incorrect. The correct answer is Undefined';
            sol2.style.color = 'red';
        }
        sol2.classList.remove('hidden');


        // Question 3: slope between (2,3) and (6,11) is (11-3)/(6-2) = 2
        const q3 = form.elements['q3'];
        const sol3 = document.getElementById('solution-3');
        if (q3 && q3.value.trim() === '2') {
            score++;
            sol3.textContent = 'Correct';
            sol3.style.color = 'green';
        } else {
            sol3.textContent = 'Incorrect. The correct answer is 2';
            sol3.style.color = 'red';
        }
        sol3.classList.remove('hidden');

        // Question 4: equation through (-2,5) and (1,-4) is y = -3x - 1
        const q4 = form.elements['q4'];
        const sol4 = document.getElementById('solution-4');
        // Acceptable answers: y = -3x - 1, y=-3x-1, y = -3x+ -1, y=-3x + -1, allow spaces
        const q4val = q4 && q4.value.replace(/\s+/g, '').toLowerCase();
        const correctForms = [
            'y=-3x-1',
            'y=-3x+-1',
            'y=-3x+(-1)',
            'y=-3x + -1',
            'y = -3x - 1',
            'y = -3x + -1',
            'y = -3x+(-1)'
        ];
        if (q4val === 'y=-3x-1' || q4val === 'y=-3x+-1' || q4val === 'y=-3x+(-1)') {
            score++;
            sol4.textContent = 'Correct';
            sol4.style.color = 'green';
        } else {
            sol4.textContent = 'Incorrect. The correct answer is y = -3x - 1';
            sol4.style.color = 'red';
        }
        sol4.classList.remove('hidden');

        // Question 5: is (8, -22) on y = -4x + 10? -4*8+10 = -32+10 = -22, so yes
        const q5 = form.elements['q5'];
        const sol5 = document.getElementById('solution-5');
        const q5val = q5 && q5.value.trim().toLowerCase();
        if (q5val === 'yes') {
            score++;
            sol5.textContent = 'Correct';
            sol5.style.color = 'green';
        } else {
            sol5.textContent = 'Incorrect. The correct answer is yes';
            sol5.style.color = 'red';
        }
        sol5.classList.remove('hidden');

    // Display score
    const scoreDiv = document.getElementById('score');
    scoreDiv.textContent = `Score: ${score} / 5`;
    scoreDiv.style.display = 'block';

        // Disable all inputs
        Array.from(form.elements).forEach(el => {
            if (el.tagName === 'INPUT' || el.type === 'radio') {
                el.disabled = true;
            }
        });
        // Disable submit button
        form.querySelector('button[type="submit"]').disabled = true;
    });
});
