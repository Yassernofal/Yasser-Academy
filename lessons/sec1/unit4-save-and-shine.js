// ==========================================
// إعدادات الفايربيز (غيرها لبيانات مشروعك)
// ==========================================
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();
const auth = firebase.auth();

// ==========================================
// الأسئلة (من كتاب التقييمات Giants)
// ==========================================
const examQuestions = [
    // --- الجزء الأول: Vocabulary ---
    { q: "My watch is very expensive. The synonym of the word 'expensive' is:", options: ["cheap", "invaluable", "valuable", "inexpensive"], answer: 2 },
    { q: "Pollution has a bad effect on our health. The antonym of 'effect' is:", options: ["cause", "reason", "impact", "influence"], answer: 0 },
    { q: "Cutting down trees .......... serious problems to the environment.", options: ["lies", "betrays", "causes", "reduces"], answer: 2 },
    { q: "The city will .......... recycling programs to help the planet.", options: ["weaken", "promote", "betray", "scam"], answer: 1 },
    { q: "We must protect the .......... from pollution as long as we can.", options: ["rumor", "scam", "environment", "ruin"], answer: 2 },
    { q: "The school started a/an .......... to clean the school playground and the surroundings.", options: ["rumors", "initiative", "scam", "methods"], answer: 1 },
    { q: "They are going home as soon as they have finished .......... down their lessons.", options: ["to write", "writing", "write", "wrote"], answer: 1 },
    { q: "Money! What money? I don't remember .......... anything from you.", options: ["taken", "to take", "taking", "take"], answer: 2 },
    { q: "I am looking forward to .......... a well-known club to do sport.", options: ["join", "joining", "have joined", "joined"], answer: 1 },
    { q: "You should avoid .......... friends with such cruel people.", options: ["to make", "making", "makes", "to making"], answer: 1 },
    { q: "My sister intended .......... a new dress for her birthday party.", options: ["will buy", "would buy", "to buy", "buy"], answer: 2 },
    { q: "They will .......... people to know their opinions about the internet service.", options: ["weaken", "betray", "survey", "deceive"], answer: 2 },
    { q: "Planting trees along the roads has a good .......... on the environment.", options: ["fact", "impact", "pact", "pack"], answer: 1 },
    { q: "She wants to record the lecture. The synonym of the word 'record' is:", options: ["register", "transmit", "delete", "ignore"], answer: 0 },
    { q: "The company has to run advertising .......... to encourage their new products.", options: ["concerns", "campaigns", "camps", "profits"], answer: 1 },
    { q: "We need to find a/an .......... solution to the problem of pollution.", options: ["alternative", "unseen", "doubtful", "unwanted"], answer: 0 },
    { q: "I can't stand .......... the exam result.", options: ["to wait", "you waited", "waiting", "wait"], answer: 2 },
    { q: "Would you consider .......... the club to practise your favorite sport?", options: ["to join", "joining", "join", "joined"], answer: 1 },
    { q: "He needs great .......... to teach the young children how to read.", options: ["honesty", "pressure", "patience", "project"], answer: 2 },
    { q: "We should .......... plastic bottles to reduce the amount of new plastic needed.", options: ["introduce", "produce", "misuse", "reuse"], answer: 3 },
    { q: "I like to collect stamps from different countries. The synonym of 'collect' is:", options: ["gather", "cut", "join", "use"], answer: 0 },

    // --- الجزء الثاني: Structure ---
    { q: "He suggested that we .......... to the zoo.", options: ["go", "to go", "gone", "going"], answer: 0 },
    { q: "I have finished .......... the report.", options: ["to write", "writing", "wrote", "write"], answer: 1 },
    { q: "Our house was robbed last night as we forgot .......... the front door.", options: ["locking", "to lock", "locked", "locks"], answer: 1 },
    { q: "I intend .......... a new mobile for my brother's birthday.", options: ["will buy", "would buy", "to buy", "buy"], answer: 2 },
    { q: "Asmaa suggested .......... to the zoo to see the giraffe.", options: ["go", "to going", "going", "to go"], answer: 2 },
    
    // --- الجزء الثالث: Rewrite ---
    { q: "Rewrite: The thief said that he had stolen the jewellery. (admitted)", options: ["He admitted stealing the jewellery.", "He admitted to steal the jewellery.", "He admitted steal the jewellery.", "He admitted stolen the jewellery."], answer: 0 },
    { q: "Rewrite: He didn't want to come to the meeting. (refused)", options: ["He refused to come to the meeting.", "He refused coming to the meeting.", "He refused come to the meeting.", "He refused to coming to the meeting."], answer: 0 },
    { q: "Rewrite: It's not a good idea to smoke cigarettes. (avoid)", options: ["You should avoid smoking cigarettes.", "You should avoid to smoke cigarettes.", "You should avoid smoke cigarettes.", "You should avoid smoked cigarettes."], answer: 0 },
    { q: "Rewrite: You shouldn't park here. (Parking)", options: ["Parking here isn't allowed.", "Parking here is allowed.", "You are allowed to park here.", "Parking here is a good idea."], answer: 0 },
    { q: "Rewrite: I no longer borrow books from the library. (stopped)", options: ["I stopped borrowing books from the library.", "I stopped to borrow books from the library.", "I stopped borrow books from the library.", "I stopped borrowed books from the library."], answer: 0 },
    { q: "Rewrite: Let's play chess. (He suggested)", options: ["He suggested playing chess.", "He suggested to play chess.", "He suggested play chess.", "He suggested played chess."], answer: 0 },
    { q: "Rewrite: The students have done the exercise. (finished)", options: ["The students finished doing the exercise.", "The students finished to do the exercise.", "The students finished do the exercise.", "The students finished done the exercise."], answer: 0 },
    { q: "Rewrite: Could you turn the light off, please? (mind)", options: ["Would you mind turning the light off?", "Would you mind to turn the light off?", "Would you mind turn the light off?", "Would you mind turned the light off?"], answer: 0 },
    { q: "Rewrite: She said that she didn't break the glass. (denied)", options: ["She denied breaking the glass.", "She denied to break the glass.", "She denied break the glass.", "She denied broken the glass."], answer: 0 },
    { q: "Rewrite: Why don't we go to the theatre? (I suggested)", options: ["I suggested going to the theatre.", "I suggested to go to the theatre.", "I suggested go to the theatre.", "I suggested went to the theatre."], answer: 0 },

    // --- الجزء الرابع: Find the mistake ---
    { q: "Find the mistake: He enjoys to play football with his mates.", options: ["He", "enjoys", "to play (should be playing)", "with"], answer: 2 },
    { q: "Find the mistake: I decided going to the party.", options: ["I", "decided", "going (should be to go)", "to the party"], answer: 2 },
    { q: "Find the mistake: They promised helping us.", options: ["They", "promised", "helping (should be to help)", "us"], answer: 2 },
    { q: "Find the mistake: She suggested to take a taxi.", options: ["She", "suggested", "to take (should be taking)", "a taxi"], answer: 2 },
    { q: "Find the mistake: We plan visiting Alex next week.", options: ["We", "plan", "visiting (should be to visit)", "next week"], answer: 2 },
    { q: "Find the mistake: He stopped to smoke because it's unhealthy.", options: ["He", "stopped", "to smoke (should be smoking)", "because"], answer: 2 },
    { q: "Find the mistake: I want going home now.", options: ["I", "want", "going (should be to go)", "now"], answer: 2 },
    { q: "Find the mistake: They enjoy to listen to music.", options: ["They", "enjoy", "to listen (should be listening)", "music"], answer: 2 },
    { q: "Find the mistake: She agreed helping me with my homework.", options: ["She", "agreed", "helping (should be to help)", "homework"], answer: 2 },
    { q: "Find the mistake: He refused working late.", options: ["He", "refused", "working (should be to work)", "late"], answer: 2 },

    // --- الجزء الخامس: Reading Comprehension ---
    { q: "To clean or dry the glass in front of the driver, use ..........", options: ["brakes", "the wipers", "the mirror", "seat belt"], answer: 1 },
    { q: "The synonym of the phrasal verb 'crash into' is ..........", options: ["bang against", "spoil", "pay a fine", "to follow"], answer: 0 },
    { q: "In order not to pay a fine, you must ..........", options: ["adjust your mirror", "fasten your seat belt", "check your oil", "change the tyres"], answer: 1 },
    { q: "What will happen if you don't fasten your seat belt?", options: ["You will have an accident.", "You will face troubles in crowded streets.", "You may pay a fine.", "Your car will break down."], answer: 2 },
    { q: "A word from the passage that means 'give no or too little attention' is ..........", options: ["forget", "neglect", "bang", "check"], answer: 1 },
    { q: "The underlined word 'that' refers to ..........", options: ["checking the tyres", "moving", "trouble", "flat tyre"], answer: 0 },
    { q: "The best title for the passage is '..........'.", options: ["Extreme rules", "The rules of life", "Why people don't like rules", "The importance of rules"], answer: 3 }
];

// ==========================================
// منطق الامتحان التفاعلي
// ==========================================
let currentQuestion = 0;
let score = 0;

function startExam() {
    // إخفاء زرار البدء وإظهار مكان الأسئلة
    document.querySelector('.btn-exam').style.display = 'none';
    document.getElementById('exam-area').style.display = 'block';
    loadQuestion();
}

function loadQuestion() {
    const container = document.getElementById('question-container');
    
    if (currentQuestion >= examQuestions.length) {
        finishExam();
        return;
    }

    const q = examQuestions[currentQuestion];
    let html = `<h4 class="mb-4 text-center">السؤال ${currentQuestion + 1} من ${examQuestions.length}</h4>`;
    html += `<div class="question-box">`;
    html += `<p class="fw-bold fs-5 mb-3" style="text-align: left; direction: ltr;">${q.q}</p>`;
    html += `<div class="options" style="direction: ltr; text-align: left;">`;
    
    q.options.forEach((opt, index) => {
        html += `<label class="option-label">
                    <input type="radio" name="q${currentQuestion}" value="${index}"> 
                    ${opt}
                 </label>`;
    });
    
    html += `</div></div>`;
    html += `<button onclick="nextQuestion()" class="btn-exam mt-3" style="font-size: 16px; padding: 10px 30px;">السؤال التالي <i class="fas fa-arrow-left"></i></button>`;
    
    container.innerHTML = html;
}

function nextQuestion() {
    const selected = document.querySelector(`input[name="q${currentQuestion}"]:checked`);
    if (!selected) {
        alert("من فضلك اختر إجابة أولاً!");
        return;
    }
    
    if (parseInt(selected.value) === examQuestions[currentQuestion].answer) {
        score++;
    }
    
    currentQuestion++;
    loadQuestion();
}

function finishExam() {
    const percentage = Math.round((score / examQuestions.length) * 100);
    let message = percentage >= 50 ? "ممتاز! استمر في التقدم." : "تحتاج إلى مراجعة الوحدة مرة أخرى.";
    
    document.getElementById('exam-area').innerHTML = `
        <div class="text-center py-5">
            <h2 class="text-success mb-4"><i class="fas fa-check-circle"></i> انتهى الامتحان!</h2>
            <h3>درجتك: <span class="text-primary">${score}</span> من ${examQuestions.length}</h3>
            <h4>النسبة المئوية: <span class="text-primary">${percentage}%</span></h4>
            <p class="lead mt-3">${message}</p>
            <button onclick="location.reload()" class="btn-exam mt-4">إعادة الامتحان</button>
        </div>
    `;

    // حفظ النتيجة في الفايربيز
    saveResultToFirebase(score, examQuestions.length, percentage);
}

// ==========================================
// دالة الرفع للفايربيز
// ==========================================
async function saveResultToFirebase(score, total, percentage) {
    const user = auth.currentUser;
    if (user) {
        try {
            await db.collection("exam_results").add({
                studentId: user.uid,
                studentEmail: user.email,
                unit: "Unit 4 - Save and Shine",
                score: score,
                total: total,
                percentage: percentage,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            });
            console.log("Result saved successfully!");
        } catch (error) {
            console.error("Error saving result: ", error);
        }
    } else {
        console.log("User not logged in. Result not saved.");
    }
}