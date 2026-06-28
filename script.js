// Select all FAQ questions
const faqQuestions = document.querySelectorAll(".faq-question");

// Add click event to each question
faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const answer =
            question.nextElementSibling;

        const icon =
            question.querySelector("span");

        // Close all other FAQs
        document
            .querySelectorAll(".faq-answer")
            .forEach(item => {

                if (item !== answer) {
                    item.classList.remove("active");
                }

            });

        document
            .querySelectorAll(".faq-question span")
            .forEach(item => {

                if (item !== icon) {
                    item.textContent = "+";
                }

            });

        // Toggle current FAQ
        answer.classList.toggle("active");

        // Change icon
        if (answer.classList.contains("active")) {
            icon.textContent = "×";
        } else {
            icon.textContent = "+";
        }

    });

});