
// Step 1: Function declaration
function checkAnswer() {

    // Step 2: Identify the correct answer
    let correctAnswer = "4";

    // Step 3: Retrieve the user's answer
    let userAnswer = document.querySelector('input[name="quiz"]:checked').value;

    // Step 4: Compare user's answer with correct answer
    if (userAnswer === correctAnswer) {
        document.getElementById("feedback").textContent = "Correct! Well done.";
    }else
        document.getElementById("feedback").textContent = "That's incorrect. Try again!"
}

// Step 5: Add event listener to the Submit Answer button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);






