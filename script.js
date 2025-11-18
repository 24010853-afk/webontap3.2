// QUIZ DATA - Dữ liệu câu hỏi
const quizData = [
    { id: 1, topic: "SAMR", question: "Mô hình SAMR gồm bao nhiêu mức độ?", options: ["2", "3", "4", "5"], correctAnswer: 2, explanation: "Mô hình SAMR có 4 mức độ: Substitution (Thay thế), Augmentation (Mở rộng), Modification (Điều chỉnh), Redefinition (Định nghĩa lại)" },
    { id: 2, topic: "SAMR", question: "Ở mức Substitution (S), công nghệ được dùng để:", options: ["Thay thế và mở rộng chức năng", "Tạo ra nhiệm vụ mới hoàn toàn", "Chỉ thay thế trực tiếp công cụ truyền thống", "Tăng tính tương tác thời gian thực"], correctAnswer: 2, explanation: "Ở mức Substitution, công nghệ chỉ thay thế trực tiếp công cụ truyền thống mà không có thay đổi về chức năng (ví dụ: dùng Word thay viết tay)" },
    { id: 3, topic: "SAMR", question: "Ví dụ của mức Augmentation (A) là:", options: ["Dùng Google Docs thay cho viết tay nhưng có thêm comment, gợi ý", "Tạo bài học VR 3D thám hiểm lịch sử", "Dùng PowerPoint thay bảng phấn", "Livestream bài giảng qua Zoom"], correctAnswer: 0, explanation: "Augmentation là khi công nghệ thay thế công cụ cũ NHƯNG có thêm các tính năng cải tiến như comment, gợi ý, kiểm tra chính tả tự động" },
    { id: 4, topic: "SAMR", question: "Hai mức độ của giai đoạn 'Enhancement' trong SAMR là:", options: ["S và A", "M và R", "R và A", "S và M"], correctAnswer: 0, explanation: "Giai đoạn Enhancement (Cải tiến) bao gồm 2 mức: Substitution (S) và Augmentation (A). Giai đoạn Transformation gồm M và R" },
    { id: 5, topic: "SAMR", question: "Mức độ nào trong SAMR cho phép giáo viên tạo ra nhiệm vụ chưa từng có khi không có công nghệ?", options: ["Substitution", "Augmentation", "Modification", "Redefinition"], correctAnswer: 3, explanation: "Redefinition (R) là mức cao nhất, cho phép tạo ra các nhiệm vụ học tập hoàn toàn mới mà không thể thực hiện được nếu không có công nghệ" },
    { id: 6, topic: "SAMR", question: "Dùng AI tạo mô phỏng phòng thí nghiệm hoá học ảo thuộc mức nào?", options: ["S", "A", "M", "R"], correctAnswer: 3, explanation: "Phòng thí nghiệm ảo là một nhiệm vụ hoàn toàn mới, không thể thực hiện mà không có công nghệ, nên thuộc mức Redefinition (R)" },
    { id: 7, topic: "TAM", question: "TAM dùng để:", options: ["Đánh giá mức độ hiệu quả của công nghệ trong dạy học", "Giải thích lý do người dùng chấp nhận công nghệ", "Đánh giá kỹ năng sư phạm số", "Thiết kế chương trình đào tạo"], correctAnswer: 1, explanation: "TAM (Technology Acceptance Model) là mô hình giải thích và dự đoán hành vi chấp nhận và sử dụng công nghệ của người dùng" },
    { id: 8, topic: "TAM", question: "Hai thành phần cốt lõi của TAM là:", options: ["PU và PEOU", "TPK và TCK", "S và A", "R và M"], correctAnswer: 0, explanation: "TAM có 2 thành phần chính: PU (Perceived Usefulness - Nhận thức về tính hữu ích) và PEOU (Perceived Ease of Use - Nhận thức về tính dễ sử dụng)" },
    { id: 9, topic: "TAM", question: "PU trong TAM nghĩa là gì?", options: ["Perceived Usability", "Perceived Usefulness", "Personal Understanding", "Practical Utility"], correctAnswer: 1, explanation: "PU là Perceived Usefulness - Nhận thức về tính hữu ích, đo lường mức độ người dùng tin rằng công nghệ sẽ giúp cải thiện hiệu suất công việc" },
    { id: 10, topic: "TAM", question: "PEOU trong TAM nhấn mạnh:", options: ["Mức độ hữu ích của công nghệ", "Mức độ dễ sử dụng", "Trải nghiệm học tập", "Tính tương thích với chương trình"], correctAnswer: 1, explanation: "PEOU (Perceived Ease of Use) - Nhận thức về tính dễ sử dụng, đánh giá mức độ mà người dùng tin rằng sử dụng công nghệ sẽ không tốn nhiều công sức" },
    { id: 11, topic: "TAM", question: "Yếu tố nào KHÔNG nằm trong TAM chuẩn?", options: ["Thái độ người dùng (Attitude)", "Ý định sử dụng (Behavioral Intention)", "Chất lượng cơ sở vật chất", "Nhận thức về hữu ích"], correctAnswer: 2, explanation: "TAM tập trung vào các yếu tố tâm lý và hành vi của người dùng (PU, PEOU, Attitude, Behavioral Intention), không đề cập đến cơ sở vật chất" },
    { id: 12, topic: "TAM", question: "Khi PU tăng thì:", options: ["Người dùng ít muốn dùng hơn", "Ý định sử dụng tăng", "Không ảnh hưởng gì", "Tính dễ dùng tự động tăng"], correctAnswer: 1, explanation: "Theo TAM, khi người dùng nhận thấy công nghệ hữu ích hơn (PU tăng), ý định sử dụng công nghệ đó cũng tăng theo" },
    { id: 13, topic: "TAM", question: "TAM thường được dùng trong lĩnh vực nào?", options: ["Nghiên cứu hành vi người dùng công nghệ", "Kiểm tra hiệu suất dạy học", "Đánh giá trải nghiệm người học trong lớp truyền thống", "Lập kế hoạch bài giảng"], correctAnswer: 0, explanation: "TAM chủ yếu được sử dụng trong các nghiên cứu về hành vi chấp nhận và sử dụng công nghệ của người dùng" },
    { id: 14, topic: "TPACK", question: "TPACK gồm bao nhiêu thành phần kiến thức chính?", options: ["2", "3", "6", "7"], correctAnswer: 1, explanation: "TPACK có 3 thành phần kiến thức chính: Technological Knowledge (Công nghệ), Pedagogical Knowledge (Sư phạm), Content Knowledge (Nội dung)" },
    { id: 15, topic: "TPACK", question: "CK trong TPACK là viết tắt của:", options: ["Creative Knowledge", "Content Knowledge", "Connection Knowledge", "Classroom Knowledge"], correctAnswer: 1, explanation: "CK là Content Knowledge - Kiến thức về nội dung môn học mà giáo viên cần dạy" },
    { id: 16, topic: "TPACK", question: "TPK trong TPACK đề cập đến:", options: ["Kỹ năng dùng công nghệ để dạy", "Hiểu về nội dung môn học", "Phong cách học tập", "Phương pháp đánh giá"], correctAnswer: 0, explanation: "TPK (Technological Pedagogical Knowledge) là kiến thức về cách sử dụng công nghệ trong các hoạt động dạy học" },
    { id: 17, topic: "TPACK", question: "Mối giao thoa lớn nhất và quan trọng nhất của TPACK là:", options: ["TCK", "TPK", "PCK", "TPACK (trung tâm)"], correctAnswer: 3, explanation: "TPACK ở trung tâm là giao thoa của cả 3 thành phần (T, P, C), thể hiện sự tích hợp tối ưu nhất của công nghệ, sư phạm và nội dung" },
    { id: 18, topic: "TPACK", question: "Ví dụ của PCK là:", options: ["Chọn video minh họa cho bài học Toán", "Sử dụng Canva làm poster sinh học", "Chọn phương pháp dạy thích hợp cho nội dung bài thơ", "Cài plugin hỗ trợ dạy học"], correctAnswer: 2, explanation: "PCK (Pedagogical Content Knowledge) là kiến thức về cách dạy một nội dung cụ thể, không liên quan đến công nghệ" },
    { id: 19, topic: "TPACK", question: "Ví dụ của TCK là:", options: ["Dùng phần mềm mô phỏng để dạy Vật lý", "Chọn cách tổ chức lớp học", "Thiết kế bài kiểm tra", "Dùng bảng đen để giải bài"], correctAnswer: 0, explanation: "TCK (Technological Content Knowledge) là hiểu biết về cách công nghệ có thể hỗ trợ biểu diễn hoặc truyền tải nội dung môn học cụ thể" },
    { id: 20, topic: "TPACK", question: "TPACK giúp giáo viên:", options: ["Tăng lương", "Kết hợp hợp lý công nghệ – sư phạm – nội dung", "Giảm thời gian soạn giáo án", "Loại bỏ hoàn toàn bài giảng truyền thống"], correctAnswer: 1, explanation: "TPACK giúp giáo viên tích hợp hiệu quả công nghệ vào quá trình dạy học dựa trên sự kết hợp hài hòa giữa công nghệ, phương pháp sư phạm và nội dung môn học" }
];

// STATE VARIABLES
let currentMode = 'menu';
let currentQuestion = 0;
let selectedAnswer = null;
let userAnswers = [];
let examTimer = null;
let timeRemaining = 600;
let history = [];

// INIT - Load history khi trang được tải
window.addEventListener('DOMContentLoaded', function() {
    loadHistory();
});

// LOAD HISTORY từ localStorage
function loadHistory() {
    const saved = localStorage.getItem('quizHistory');
    if (saved) {
        history = JSON.parse(saved);
        updateMenuStats();
    }
}

// SAVE HISTORY vào localStorage
function saveHistory() {
    localStorage.setItem('quizHistory', JSON.stringify(history));
}

// UPDATE MENU STATS
function updateMenuStats() {
    const total = history.length;
    const correct = history.filter(h => h.correct).length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    
    document.getElementById('totalAnswered').textContent = total;
    document.getElementById('accuracyRate').textContent = percentage + '%';
    
    const wrongAnswers = history.filter(h => !h.correct);
    const wrongQuestionIds = [...new Set(wrongAnswers.map(h => h.questionId))];
    
    if (wrongQuestionIds.length > 0) {
        document.getElementById('reviewAlert').classList.remove('hidden');
        document.getElementById('reviewText').textContent = 
            `Bạn có ${wrongQuestionIds.length} câu hỏi cần ôn lại để củng cố kiến thức!`;
    }
}

// SHOW SCREEN
function showScreen(screenId) {
    document.getElementById('menuScreen').classList.add('hidden');
    document.getElementById('quizScreen').classList.add('hidden');
    document.getElementById('resultsScreen').classList.add('hidden');
    document.getElementById('statsScreen').classList.add('hidden');
    document.getElementById(screenId).classList.remove('hidden');
}

// START PRACTICE MODE
function startPractice() {
    currentMode = 'practice';
    currentQuestion = 0;
    selectedAnswer = null;
    userAnswers = [];
    
    showScreen('quizScreen');
    document.getElementById('timerDisplay').classList.add('hidden');
    document.getElementById('submitBtn').classList.add('hidden');
    document.getElementById('nextBtn').classList.remove('hidden');
    
    displayQuestion();
}

// START EXAM MODE
function startExam() {
    currentMode = 'exam';
    currentQuestion = 0;
    selectedAnswer = null;
    userAnswers = Array(quizData.length).fill(null);
    timeRemaining = 600;
    
    showScreen('quizScreen');
    document.getElementById('timerDisplay').classList.remove('hidden');
    document.getElementById('submitBtn').classList.add('hidden');
    document.getElementById('nextBtn').classList.remove('hidden');
    
    startTimer();
    displayQuestion();
}

// TIMER
function startTimer() {
    if (examTimer) clearInterval(examTimer);
    
    examTimer = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(examTimer);
            submitExam();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    document.getElementById('timeRemaining').textContent = 
        `${mins}:${secs.toString().padStart(2, '0')}`;
}

// DISPLAY QUESTION
function displayQuestion() {
    const question = quizData[currentQuestion];
    
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('topicLabel').textContent = question.topic;
    document.getElementById('questionProgress').textContent = 
        `Câu ${currentQuestion + 1}/${quizData.length}`;
    
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'w-full text-left p-4 rounded-xl transition-all duration-300 option-btn';
        button.style.background = 'rgba(255, 255, 255, 0.05)';
        button.style.border = '2px solid rgba(255, 255, 255, 0.1)';
        
        if (currentMode === 'exam' && userAnswers[currentQuestion] === index) {
            button.classList.add('selected');
        }
        
        button.innerHTML = `
            <div class="flex items-center justify-between">
                <span class="font-medium">
                    ${String.fromCharCode(65 + index)}. ${option}
                </span>
            </div>
        `;
        
        button.onclick = () => selectAnswer(index);
        container.appendChild(button);
    });
    
    document.getElementById('explanationBox').classList.add('hidden');
    document.getElementById('prevBtn').disabled = currentQuestion === 0;
    
    if (currentMode === 'exam' && currentQuestion === quizData.length - 1) {
        document.getElementById('nextBtn').classList.add('hidden');
        document.getElementById('submitBtn').classList.remove('hidden');
    }
}

// SELECT ANSWER
function selectAnswer(answerIndex) {
    selectedAnswer = answerIndex;
    const question = quizData[currentQuestion];
    
    if (currentMode === 'practice') {
        const isCorrect = answerIndex === question.correctAnswer;
        
        history.push({
            questionId: question.id,
            topic: question.topic,
            correct: isCorrect,
            timestamp: Date.now()
        });
        saveHistory();
        
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === question.correctAnswer) {
                btn.classList.add('correct');
            } else if (idx === answerIndex && !isCorrect) {
                btn.classList.add('wrong');
            }
        });
        
        const explanationBox = document.getElementById('explanationBox');
        explanationBox.classList.remove('hidden');
        explanationBox.className = 'mt-6 p-4 rounded-xl ' + (isCorrect ? 'correct' : 'wrong');
        
        document.getElementById('resultText').textContent = 
            isCorrect ? '✅ Chính xác!' : '❌ Chưa đúng!';
        document.getElementById('explanationText').textContent = question.explanation;
        
    } else if (currentMode === 'exam') {
        userAnswers[currentQuestion] = answerIndex;
        
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach((btn, idx) => {
            btn.classList.remove('selected');
            if (idx === answerIndex) {
                btn.classList.add('selected');
            }
        });
    }
}

// NAVIGATION
function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        selectedAnswer = currentMode === 'exam' ? userAnswers[currentQuestion] : null;
        displayQuestion();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        selectedAnswer = currentMode === 'exam' ? userAnswers[currentQuestion] : null;
        displayQuestion();
    }
}

// SUBMIT EXAM
function submitExam() {
    if (examTimer) clearInterval(examTimer);
    
    userAnswers.forEach((answer, index) => {
        if (answer !== null) {
            const isCorrect = answer === quizData[index].correctAnswer;
            history.push({
                questionId: quizData[index].id,
                topic: quizData[index].topic,
                correct: isCorrect,
                timestamp: Date.now()
            });
        }
    });
    saveHistory();
    
    const score = userAnswers.filter((answer, index) => 
        answer === quizData[index].correctAnswer
    ).length;
    const percentage = Math.round((score / quizData.length) * 100);
    
    document.getElementById('finalScore').textContent = `${score}/${quizData.length}`;
    document.getElementById('finalPercentage').textContent = percentage + '%';
    
    let message = '💪 Cố gắng thêm!';
    if (percentage >= 80) message = '🎉 Xuất sắc!';
    else if (percentage >= 60) message = '👍 Khá tốt!';
    document.getElementById('finalMessage').textContent = message;
    
    const gridContainer = document.getElementById('answerGrid');
    gridContainer.innerHTML = '';
    
    quizData.forEach((q, index) => {
        const div = document.createElement('div');
        div.className = 'answer-grid-item ';
        
        const userAnswer = userAnswers[index];
        if (userAnswer === null) {
            div.className += 'unanswered';
        } else if (userAnswer === q.correctAnswer) {
            div.className += 'correct';
        } else {
            div.className += 'wrong';
        }
        
        div.textContent = index + 1;
        gridContainer.appendChild(div);
    });
    
    showScreen('resultsScreen');
}

// SHOW STATS
function showStats() {
    const topics = ['SAMR', 'TAM', 'TPACK'];
    const topicQuestionCounts = { 'SAMR': 6, 'TAM': 7, 'TPACK': 7 };
    
    const total = history.length;
    const correct = history.filter(h => h.correct).length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    
    document.getElementById('statsTotalAnswered').textContent = total;
    document.getElementById('statsCorrect').textContent = correct;
    document.getElementById('statsAccuracy').textContent = percentage + '%';
    
    topics.forEach(topic => {
        const topicHistory = history.filter(h => h.topic === topic);
        const topicCorrect = topicHistory.filter(h => h.correct).length;
        const topicTotal = topicHistory.length;
        const topicPercentage = topicTotal > 0 ? Math.round((topicCorrect / topicTotal) * 100) : 0;
        
        const topicName = topic.toLowerCase();
        document.getElementById(topicName + 'Percentage').textContent = topicPercentage + '%';
        document.getElementById(topicName + 'Progress').style.width = topicPercentage + '%';
        document.getElementById(topicName + 'Detail').textContent = 
            `${topicCorrect}/${topicQuestionCounts[topic]} câu đúng`;
    });
    
    showScreen('statsScreen');
}

// BACK TO MENU
function backToMenu() {
    if (examTimer) clearInterval(examTimer);
    showScreen('menuScreen');
    updateMenuStats();
}