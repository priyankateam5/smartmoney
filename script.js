
document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation Mobile Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // --- Feature 2: Money Management Topics ---
    const topicButtons = document.querySelectorAll('.topic-btn');
    const topicDisplay = document.getElementById('topic-display');

    const topicsData = {
        budgeting: {
            title: "Budgeting Basics",
            content: "Budgeting is creating a plan for your money. It ensures you don't spend more than you earn.",
            example: "Example: The 50/30/20 Rule - 50% Needs, 30% Wants, 20% Savings.",
            dos: ["Track every expense", "Prioritize needs"],
            donts: ["Ignore small purchases", "Spend before saving"]
        },
        saving: {
            title: "Saving vs Spending",
            content: "Saving is setting aside money for the future. Spending is using money for goods and services.",
            example: "Buying a generic brand item instead of premium saves money.",
            dos: ["Pay yourself first", "Set clear goals"],
            donts: ["Impulse buy", "Dip into savings for non-emergencies"]
        },
        banking: {
            title: "Banking Basics",
            content: "Banks keep your money safe. Use savings accounts for interest and current accounts for daily use.",
            example: "UPI allows instant transfers directly from your bank account.",
            dos: ["Keep PINs secret", "Check statements regularly"],
            donts: ["Share OTPs", "Use public Wi-Fi for banking"]
        },
        loans: {
            title: "Loans, EMI & Interest",
            content: "A loan is borrowed money you pay back with interest. EMI is the monthly repayment amount.",
            example: "If you borrow ₹100 at 10% interest, you pay back ₹110.",
            dos: ["Compare interest rates", "Read terms carefully"],
            donts: ["Borrow more than you need", "Miss EMI payments"]
        },
        insurance: {
            title: "Insurance & Emergency Funds",
            content: "Insurance protects you from financial loss. An emergency fund covers unexpected costs.",
            example: "Health insurance pays for hospital bills so your savings are safe.",
            dos: ["Start an emergency fund", "Insure health and life"],
            donts: ["Treat insurance as investment", "Delay buying coverage"]
        }
    };

    function loadTopic(topicKey) {
        const data = topicsData[topicKey];
        topicDisplay.innerHTML = `
            <h3>${data.title}</h3>
            <p>${data.content}</p>
            <div class="topic-card-content" style="margin-top: 20px;">
                <p><strong>${data.example}</strong></p>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 15px;">
                    <div>
                        <h4 style="color: #10b981;">Do's <i class="fas fa-check"></i></h4>
                        <ul>${data.dos.map(item => `<li>${item}</li>`).join('')}</ul>
                    </div>
                    <div>
                        <h4 style="color: #ef4444;">Don'ts <i class="fas fa-times"></i></h4>
                        <ul>${data.donts.map(item => `<li>${item}</li>`).join('')}</ul>
                    </div>
                </div>
            </div>
        `;
    }

    topicButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            topicButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadTopic(btn.dataset.topic);
        });
    });

    // Load default topic
    loadTopic('budgeting');

    // --- Feature 3: Quiz Logic ---
    const quizQuestions = [
        {
            q: "What is the 50/30/20 rule related to?",
            options: ["Cooking", "Budgeting", "Exercise", "Reading"],
            a: 1 // index of correct answer
        },
        {
            q: "Which of these is a 'Need'?",
            options: ["Latest iPhone", "Netflix Subscription", "Groceries", "Designer Shoes"],
            a: 2
        },
        {
            q: "What does EMI stand for?",
            options: ["Equated Monthly Installment", "Every Month Income", "Earn Money Instantly", "Early Morning Investment"],
            a: 0
        },
        {
            q: "Why should you have an emergency fund?",
            options: ["To buy a luxury car", "For unexpected expenses", "To lend to friends", "To go on vacation only"],
            a: 1
        },
        {
            q: "Compound interest is often called the 8th wonder of the world because:",
            options: ["It makes you lose money", "It helps money grow faster over time", "It is very complicated", "It is illegal"],
            a: 1
        }
    ];

    let currentQuestion = 0;
    let score = 0;

    const quizStart = document.getElementById('quiz-start');
    const quizQuestionEl = document.getElementById('quiz-question');
    const quizResult = document.getElementById('quiz-result');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const feedbackEl = document.getElementById('feedback');
    const nextBtn = document.getElementById('next-btn');

    document.getElementById('start-quiz-btn').addEventListener('click', () => {
        quizStart.classList.add('hidden');
        quizQuestionEl.classList.remove('hidden');
        loadQuestion();
    });

    function loadQuestion() {
        const q = quizQuestions[currentQuestion];
        questionText.textContent = `${currentQuestion + 1}. ${q.q}`;
        optionsContainer.innerHTML = '';
        feedbackEl.textContent = '';
        feedbackEl.className = 'feedback';
        nextBtn.classList.add('hidden');

        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.addEventListener('click', () => checkAnswer(index, q.a, btn));
            optionsContainer.appendChild(btn);
        });
    }

    function checkAnswer(selected, correct, btn) {
        // Disable all buttons
        const allBtns = optionsContainer.querySelectorAll('.option-btn');
        allBtns.forEach(b => b.disabled = true);

        if (selected === correct) {
            btn.classList.add('correct');
            feedbackEl.textContent = "Correct! Great financial knowledge.";
            feedbackEl.style.color = "#10b981";
            score++;
        } else {
            btn.classList.add('wrong');
            allBtns[correct].classList.add('correct'); // Show correct one
            feedbackEl.textContent = "Incorrect. The right choice is highlighted.";
            feedbackEl.style.color = "#ef4444";
        }

        if (currentQuestion < quizQuestions.length - 1) {
            nextBtn.textContent = "Next Question";
            nextBtn.onclick = () => {
                currentQuestion++;
                loadQuestion();
            };
        } else {
            nextBtn.textContent = "See Results";
            nextBtn.onclick = showResults;
        }
        nextBtn.classList.remove('hidden');
    }

    function showResults() {
        quizQuestionEl.classList.add('hidden');
        quizResult.classList.remove('hidden');
        document.getElementById('score').textContent = score;
        
        const msg = document.getElementById('score-message');
        if(score === 5) msg.textContent = "Perfect! You're a money master!";
        else if (score >= 3) msg.textContent = "Good job! You know the basics well.";
        else msg.textContent = "Keep learning! Check out the topics section again.";
    }

    document.getElementById('restart-quiz-btn').addEventListener('click', () => {
        score = 0;
        currentQuestion = 0;
        quizResult.classList.add('hidden');
        quizStart.classList.remove('hidden');
    });


    // --- Feature 4: AI Money Guide ---
    const chatWindow = document.getElementById('chat-window');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const quickBtns = document.querySelectorAll('.quick-btn');

    // Simple keyword mapping
    const aiKnowledge = [
        { keys: ['hello', 'hi', 'hey'], response: "Hello! Ready to talk about money?" },
        { keys: ['emi'], response: "EMI stands for Equated Monthly Installment. It's the fixed amount you pay back to the bank every month for a loan." },
        { keys: ['budget', 'budgeting'], response: "Budgeting is creating a plan for your money. It helps you track income and expenses so you don't overspend." },
        { keys: ['save', 'saving', 'why save'], response: "Saving money helps you prepare for emergencies, buy things you want later, and build wealth for the future." },
        { keys: ['invest', 'investing'], response: "Investing is using your money to buy assets (like stocks or property) that can grow in value over time." },
        { keys: ['interest'], response: "Interest is the cost of borrowing money, or the money earned when you save it in a bank." },
        { keys: ['loan'], response: "A loan is money you borrow from a bank that must be paid back with interest over time." }
    ];

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `message ${sender}-message`;
        div.innerHTML = `<p>${text}</p>`;
        chatWindow.appendChild(div);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    function getBotResponse(input) {
        input = input.toLowerCase();
        for (let item of aiKnowledge) {
            if (item.keys.some(key => input.includes(key))) {
                return item.response;
            }
        }
        return "That's a great question! I'm still learning, but generally, spending less than you earn is the golden rule of finance.";
    }

    function handleChat() {
        const text = userInput.value.trim();
        if (!text) return;
        
        addMessage(text, 'user');
        userInput.value = '';
        
        setTimeout(() => {
            const response = getBotResponse(text);
            addMessage(response, 'bot');
        }, 500);
    }

    sendBtn.addEventListener('click', handleChat);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });

    quickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            userInput.value = btn.textContent;
            handleChat();
        });
    });

    // --- Feature 5: Calculators ---
    
    // EMI Calculator
    document.getElementById('calc-emi-btn').addEventListener('click', () => {
        const p = parseFloat(document.getElementById('loan-amount').value);
        const r = parseFloat(document.getElementById('interest-rate').value) / 12 / 100;
        const n = parseFloat(document.getElementById('loan-tenure').value);

        if (p && r && n) {
            const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            const totalPaid = emi * n;
            const totalInterest = totalPaid - p;

            document.getElementById('monthly-emi').textContent = `₹${emi.toFixed(0)}`;
            document.getElementById('total-interest').textContent = `₹${totalInterest.toFixed(0)}`;
            document.getElementById('total-amount').textContent = `₹${totalPaid.toFixed(0)}`;
            
            document.getElementById('emi-result').classList.remove('hidden');
        } else {
            alert("Please enter valid loan details.");
        }
    });

    // Savings Calculator
    document.getElementById('calc-savings-btn').addEventListener('click', () => {
        const monthly = parseFloat(document.getElementById('monthly-savings').value);
        const years = parseFloat(document.getElementById('savings-years').value);
        const rate = parseFloat(document.getElementById('savings-rate').value) / 100;
        
        if (monthly && years) {
            const months = years * 12;
            let totalValue = 0;
            // Simple monthly compounding estimate
            // FV = P * (((1 + r)^n - 1) / r) * (1 + r)  (for beginning of period payments)
            // Using simplified yearly compound for approximation or monthly? 
            // Let's use Monthly SIP formula: M * ({[1 + i]^n - 1} / i) * (1 + i)
            const i = rate / 12;
            totalValue = monthly * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
            
            const totalInvested = monthly * months;
            const growth = totalValue - totalInvested;

            document.getElementById('total-invested').textContent = `₹${totalInvested.toFixed(0)}`;
            document.getElementById('growth').textContent = `₹${growth.toFixed(0)}`;
            document.getElementById('total-value').textContent = `₹${totalValue.toFixed(0)}`;
            
            document.getElementById('savings-result').classList.remove('hidden');
        } else {
            alert("Please enter valid savings details.");
        }
    });

});
