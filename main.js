// Participation Activity 2
function compute_rank() {
    let math_score = Number(document.getElementById('math_score').value);

    if (math_score > 94) {
        window.alert('Gold')
    }
    if (math_score >= 90 && math_score <= 94) {
        window.alert('Silver')
    }
    if (math_score >= 80 && math_score <= 89) {
        window.alert('Bronze')
    }
    if (math_score >= 70 && math_score <= 79) {
        window.alert('Merit')
    }
    if (math_score < 69) {
        window.alert('Participation')
    }
}