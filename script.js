document.getElementById('extractButton').addEventListener('click', function() {
    var inputText = document.getElementById('inputText').value;
    var colonIndex = inputText.indexOf(':');
    if (colonIndex !== -1) {
        var email = inputText.substring(0, colonIndex);
        document.getElementById('resultText').value = email;
    } else {
        document.getElementById('resultText').value = 'Formato inválido';
    }
});