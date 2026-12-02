// Quiz Data
const quizData = [
    {
        question: "A software system becomes increasingly complex after several releases. The development team does not take any action to reduce this complexity. Which Lehman's law describes this situation?",
        options: [
            "Continuing Change",
            "Increasing Complexity",
            "Conservation of Familiarity",
            "Self-Regulation"
        ],
        correct: 1
    },
    {
        question: "A software company continuously adds new features because users' expectations are increasing. Which Lehman's law is demonstrated?",
        options: [
            "Declining Quality",
            "Continuing Change",
            "Continuing Growth",
            "Feedback System"
        ],
        correct: 2
    },
    {
        question: "A software system receives approximately the same amount of development effort in every release, even though its functionality changes. Which law does this illustrate?",
        options: [
            "Conservation of Organizational Stability",
            "Conservation of Familiarity",
            "Increasing Complexity",
            "Continuing Growth"
        ],
        correct: 0
    },
    {
        question: "A development team notices that users are becoming dissatisfied with a system because it has not been updated to meet their changing needs. Which law is violated by ignoring this situation?",
        options: [
            "Self-Regulation",
            "Feedback System",
            "Declining Quality",
            "Continuing Change"
        ],
        correct: 3
    },
    {
        question: "A software system's design is not maintained, and new operational constraints are ignored. Users gradually perceive the system as having lower quality. Which Lehman's law explains this?",
        options: [
            "Continuing Growth",
            "Declining Quality",
            "Conservation of Familiarity",
            "Self-Regulation"
        ],
        correct: 1
    },
    {
        question: "A company modifies an existing application to work with a newly installed operating system. Which maintenance type is most appropriate?",
        options: [
            "Corrective",
            "Perfective",
            "Adaptive",
            "Preventive"
        ],
        correct: 2
    },
    {
        question: "A software application works correctly, but its code is restructured to make future maintenance easier. Which maintenance type is this?",
        options: [
            "Perfective",
            "Corrective",
            "Adaptive",
            "Reductive"
        ],
        correct: 0
    },
    {
        question: "A system has not failed yet, but developers modify it to reduce the risk of future failures. Which maintenance type is being performed?",
        options: [
            "Corrective",
            "Adaptive",
            "Perfective",
            "Preventive"
        ],
        correct: 3
    },
    {
        question: "A program produces incorrect results after deployment. The maintenance team identifies and fixes the defective code. Which maintenance type is this?",
        options: [
            "Perfective",
            "Corrective",
            "Preventive",
            "Adaptive"
        ],
        correct: 1
    },
    {
        question: "A company changes its application from batch processing to online processing. Which classification best describes this change?",
        options: [
            "Corrective maintenance",
            "Perfective maintenance",
            "Adaptive maintenance",
            "Preventive maintenance"
        ],
        correct: 2
    },
    {
        question: "A team changes the implementation of a system without changing any of its existing requirements. According to Kitchenham's classification, this is:",
        options: [
            "An enhancement",
            "A correction",
            "An investigation",
            "A preventive activity"
        ],
        correct: 0
    },
    {
        question: "A system has a defect because its actual output differs from its expected output. According to Kitchenham, which activity is required?",
        options: [
            "Enhancement",
            "Correction",
            "Adaptation",
            "Reengineering"
        ],
        correct: 1
    },
    {
        question: "A maintenance team reviews source code, examines the ripple effect of a proposed change, and designs tests before modifying the system. According to Chapin's classification, this is:",
        options: [
            "Groomative",
            "Reformative",
            "Evaluative",
            "Consultive"
        ],
        correct: 2
    },
    {
        question: "A maintenance team replaces outdated documentation with documentation that reflects the current program code and test plans. Which activity type is this?",
        options: [
            "Reformative",
            "Groomative",
            "Preventive",
            "Updative"
        ],
        correct: 3
    },
    {
        question: "A team improves documentation readability, makes documents consistent with system changes, and prepares training materials. Which activity type is this?",
        options: [
            "Reformative",
            "Updative",
            "Consultive",
            "Evaluative"
        ],
        correct: 0
    },
    {
        question: "A maintenance team changes naming conventions, modifies access authorizations, and replaces algorithms with simpler ones. Which activity type best describes these activities?",
        options: [
            "Preventive",
            "Groomative",
            "Reductive",
            "Enhancive"
        ],
        correct: 1
    },
    {
        question: "A software organization ports an application to a different execution platform and increases the use of COTS components. Which Chapin activity type is demonstrated?",
        options: [
            "Performance",
            "Preventive",
            "Adaptive",
            "Corrective"
        ],
        correct: 2
    },
    {
        question: "A maintenance team reduces the amount of data entered into a system and decreases the amount of data produced for customers. Which activity type is this?",
        options: [
            "Enhancive",
            "Performance",
            "Groomative",
            "Reductive"
        ],
        correct: 3
    },
    {
        question: "A team adds new business rules and data flows to increase the functionality available to customers. Which activity type is this?",
        options: [
            "Enhancive",
            "Reductive",
            "Corrective",
            "Evaluative"
        ],
        correct: 0
    },
    {
        question: "A system's uptime is improved, and slower algorithms are replaced with faster ones. Which Chapin activity type best describes this?",
        options: [
            "Preventive",
            "Performance",
            "Groomative",
            "Updative"
        ],
        correct: 1
    },
    {
        question: "An activity changes software to improve maintainability and prepare for a future transition to emerging technology. Which activity type is this?",
        options: [
            "Adaptive",
            "Performance",
            "Preventive",
            "Corrective"
        ],
        correct: 2
    },
    {
        question: "Objective evidence collected during a maintenance activity is ambiguous. According to the slides, what is the overall default classification?",
        options: [
            "Corrective",
            "Preventive",
            "Consultive",
            "Evaluative"
        ],
        correct: 3
    },
    {
        question: "A company wants to modernize a legacy system without directly changing its internal implementation. It creates a software layer that hides the system's complexity. Which option is being used?",
        options: [
            "Wrap",
            "Freeze",
            "Discard and redevelop",
            "Carry on maintenance"
        ],
        correct: 0
    },
    {
        question: "An organization decides that its legacy software should receive no further development or maintenance work. Which legacy management option is this?",
        options: [
            "Outsource",
            "Freeze",
            "Wrap",
            "Reengineering"
        ],
        correct: 1
    },
    {
        question: "A company decides to completely abandon its old application and develop a replacement from scratch. Which option is this?",
        options: [
            "Carry on maintenance",
            "Freeze",
            "Discard and redevelop",
            "Outsource"
        ],
        correct: 2
    },
    {
        question: "During reverse engineering, developers examine the existing software and create a more abstract representation without modifying the original system. Which statement is correct?",
        options: [
            "The system is being forward engineered",
            "The system is being refactored",
            "The system is being discarded",
            "The activity is reverse engineering"
        ],
        correct: 3
    },
    {
        question: "Which sequence correctly represents the reengineering formula described by Jacobson and Lindstrom?",
        options: [
            "Reverse Engineering + Alteration + Forward Engineering",
            "Forward Engineering + Testing",
            "Refactoring + Software Reuse",
            "Maintenance + Documentation"
        ],
        correct: 0
    },
    {
        question: "A developer changes one software component, but the modification may affect several dependent components. Which activity helps identify these possible consequences?",
        options: [
            "Program comprehension",
            "Impact analysis",
            "Software reuse",
            "Software rejuvenation"
        ],
        correct: 1
    },
    {
        question: "A developer restructures the internal code of a program while preserving its external behavior. Which technique is being used?",
        options: [
            "Reverse engineering",
            "Reengineering",
            "Refactoring",
            "Migration"
        ],
        correct: 2
    },
    {
        question: "A software component performs several unrelated operations and depends heavily on many other components. Which reusable-component characteristics are missing?",
        options: [
            "Adaptability and reliability",
            "Portability and understandability",
            "Environmental independence and reliability",
            "High cohesion and loose coupling"
        ],
        correct: 3
    },
    {
        question: "A component can be reused on different platforms without being restricted to its original hardware or software environment. Which characteristic does it demonstrate?",
        options: [
            "Portability",
            "High cohesion",
            "Reliability",
            "Understandability"
        ],
        correct: 0
    },
    {
        question: "A software component is easy to understand, but it is strongly dependent on several other components. Which characteristic is missing?",
        options: [
            "Adaptability",
            "Loose coupling",
            "Reliability",
            "Environmental independence"
        ],
        correct: 1
    },
    {
        question: "A maintenance organization receives a change request. Before modifying the software, engineers investigate the request and evaluate its impact. Which maintenance activity are they performing?",
        options: [
            "Modification",
            "Management",
            "Investigation",
            "Quality assurance"
        ],
        correct: 2
    },
    {
        question: "A change request has been investigated and approved by the change control board. However, the modification is not scheduled until an SLA is signed. Why?",
        options: [
            "Because reverse engineering must be completed first",
            "Because the customer must rewrite the software",
            "Because Level 1 support must approve the code",
            "Because the SLA specifies maintenance service performance targets"
        ],
        correct: 3
    },
    {
        question: "A user reports a software problem. The support employee records the report and identifies the technical person who can help. Which support level is responsible?",
        options: [
            "Level 1",
            "Level 2",
            "Level 3",
            "Change control board"
        ],
        correct: 0
    },
    {
        question: "A technical expert analyzes a user's problem and suggests a temporary workaround, but does not modify the actual product code. Which support level is this?",
        options: [
            "Level 1",
            "Level 2",
            "Level 3",
            "Configuration management"
        ],
        correct: 1
    },
    {
        question: "A programmer performs an actual modification to the product software to solve a reported problem. Which support level is involved?",
        options: [
            "Level 1",
            "Level 2",
            "Level 3",
            "Event management"
        ],
        correct: 2
    },
    {
        question: "A program calculates the lowest common multiple of two integers, and all its functional and non-functional properties are formally defined. Which SPE category does it belong to?",
        options: [
            "P-type",
            "E-type",
            "Legacy type",
            "S-type"
        ],
        correct: 3
    },
    {
        question: "A chess-playing program is modified to better solve the same practical problem as conditions change. Which SPE category best describes it?",
        options: [
            "P-type",
            "S-type",
            "E-type",
            "Specified type"
        ],
        correct: 0
    },
    {
        question: "A business application is embedded in the real world and must continuously change as business requirements and the surrounding environment change. Which SPE category is it?",
        options: [
            "S-type",
            "E-type",
            "P-type",
            "Fixed type"
        ],
        correct: 1
    },
    {
        question: "Which statement best distinguishes an E-type program from an S-type program?",
        options: [
            "An E-type program has a completely fixed formal specification",
            "An S-type program changes whenever the real world changes",
            "An E-type program evolves with the real world, while an S-type program is judged against its formal specification",
            "Both types have exactly the same evolutionary characteristics"
        ],
        correct: 2
    },
    {
        question: "A researcher studies why software systems evolve, what causes the changes, and what effects evolution produces. Which approach is being used?",
        options: [
            "Process improvement",
            "Preventive maintenance",
            "Software reengineering",
            "Explanatory approach"
        ],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswers = [];

// Start Quiz
function startQuiz() {
    document.querySelector('.hero').style.display = 'none';
    document.getElementById('quizContainer').style.display = 'flex';
    showQuestion();
}

// Show Current Question
function showQuestion() {
    const question = quizData[currentQuestion];
    document.getElementById('questionTitle').textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    document.getElementById('question').textContent = question.question;
    
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option';
        optionEl.innerHTML = `<span>${String.fromCharCode(65 + index)}.</span> ${option}`;
        optionEl.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionEl);
    });
    
    // Update Progress
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    document.getElementById('progress').style.width = progress + '%';
    
    document.getElementById('nextBtn').style.display = 'none';
}

// Select Option
function selectOption(selectedIndex) {
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        option.classList.remove('selected');
        if (index === selectedIndex) {
            option.classList.add('selected');
        }
    });
    
    selectedAnswers[currentQuestion] = selectedIndex;
    document.getElementById('nextBtn').style.display = 'block';
}

// Next Question
function nextQuestion() {
    const selected = selectedAnswers[currentQuestion];
    if (selected === quizData[currentQuestion].correct) {
        score++;
    }
    
    currentQuestion++;
    
    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showResults();
    }
}

// Show Results

// Show Results
function showResults() {
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('results').style.display = 'flex';

    const percentage = Math.round((score / quizData.length) * 100);

    document.getElementById('finalScore').textContent =
        `${score}/${quizData.length} (${percentage}%)`;

    document.getElementById('score').textContent = score;

    let message = '';

    if (percentage >= 80) {
        message = '🎉 Outstanding! You\'re a QuizMaster!';
    } else if (percentage >= 60) {
        message = '👍 Great job! Keep learning!';
    } else if (percentage >= 40) {
        message = '📚 Good effort! Try again!';
    } else {
        message = '💪 Keep practicing! You\'ll get there!';
    }

    document.getElementById('scoreMessage').textContent = message;

    // Find Wrong Answers
    const wrongAnswers = quizData
        .map((question, index) => ({
            ...question,
            questionNumber: index + 1,
            userAnswer: selectedAnswers[index]
        }))
        .filter(question => question.userAnswer !== question.correct);

    // Display Wrong Answers
    const wrongContainer = document.getElementById('wrongAnswers');

    wrongContainer.innerHTML = '';

    const title = document.createElement('h2');
    title.textContent = `Review Your Mistakes (${wrongAnswers.length})`;
    wrongContainer.appendChild(title);

    if (wrongAnswers.length === 0) {
        const success = document.createElement('p');
        success.textContent = '🎉 Perfect! You answered all questions correctly!';
        wrongContainer.appendChild(success);
        return;
    }

    wrongAnswers.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'wrong-answer-card';

        const questionTitle = document.createElement('h3');
        questionTitle.textContent =
            `${index + 1}. ${item.question}`;

        const yourAnswer = document.createElement('p');
        yourAnswer.className = 'your-answer';
        yourAnswer.textContent =
            `Your Answer: ${item.userAnswer === undefined
                ? 'No Answer'
                : String.fromCharCode(65 + item.userAnswer) + '. ' + item.options[item.userAnswer]}`;

        const correctAnswer = document.createElement('p');
        correctAnswer.className = 'correct-answer';
        correctAnswer.textContent =
            `Correct Answer: ${String.fromCharCode(65 + item.correct)}. ${item.options[item.correct]}`;

        card.appendChild(questionTitle);
        card.appendChild(yourAnswer);
        card.appendChild(correctAnswer);

        wrongContainer.appendChild(card);
    });
}


// Restart Quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswers = [];
    document.getElementById('results').style.display = 'none';
    document.querySelector('.hero').style.display = 'flex';
}
