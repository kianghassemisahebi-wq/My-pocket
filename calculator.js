let calcValue = '';

function openCalculator() {
    calcValue = '';
    document.getElementById('calcDisplay').value = '';
    document.getElementById('calculatorModal').classList.add('active');
}

function closeCalculator() {
    const result = document.getElementById('calcDisplay').value;
    if (result && !isNaN(parseFloat(result))) {
        document.getElementById('txAmount').value = parseFloat(result);
    }
    document.getElementById('calculatorModal').classList.remove('active');
}

function appendCalc(val) {
    calcValue += val;
    document.getElementById('calcDisplay').value = calcValue;
}

function clearCalc() {
    calcValue = '';
    document.getElementById('calcDisplay').value = '';
}

function calculateResult() {
    try {
        const result = Function('"use strict"; return (' + calcValue + ')')();
        calcValue = String(result);
        document.getElementById('calcDisplay').value = calcValue;
    } catch {
        document.getElementById('calcDisplay').value = 'Error';
        calcValue = '';
    }
}
