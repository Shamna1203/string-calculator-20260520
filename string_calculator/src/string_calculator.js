// StringCalculator.js
function StringCalculator() {}
StringCalculator.prototype.add = function(string_numbers) {
    if (string_numbers === '') return 0;
    var parts = string_numbers.split(',');
    var sum = 0;
    for (var i = 0; i < parts.length; i++) {
        sum += parseInt(parts[i], 10);
    }
    return sum;
};
