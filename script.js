// ==========================================
// 1. FORTUNE DATABASE (35 Polished Messages)
// ==========================================
const FORTUNE_MESSAGES = [
    "오늘은 새로운 기회가 찾아올 수 있는 특별한 날입니다. 마음을 열어두세요.",
    "주변 사람과의 따뜻한 소통이 생각지 못한 큰 행운을 가져올 것입니다.",
    "오랫동안 고민하던 문제의 실마리가 드디어 풀리기 시작하는 날입니다.",
    "예상치 못한 기쁜 소식이 당신의 문을 두드릴 준비를 하고 있습니다.",
    "작은 친절이 큰 인연으로 돌아옵니다. 오늘 만나는 사람들에게 미소를 지어보세요.",
    "오늘은 중요한 결정을 내리기 좋은 시기입니다. 당신의 직관을 믿으세요.",
    "서두르지 않고 한 걸음씩 나아갈 때, 가장 완벽한 목적지에 도달합니다.",
    "과거의 아쉬움은 뒤로하고, 오늘 찾아올 새로운 바람을 맞이하세요.",
    "당신이 뿌린 노력의 씨앗이 마침내 아름다운 꽃을 피우기 시작합니다.",
    "마음의 평온을 유지할 때, 진정한 지혜와 행운이 깃들게 될 것입니다.",
    "뜻밖의 장소에서 귀인을 만나 조언을 구하거나 도움을 받게 됩니다.",
    "오늘의 소소한 행복이 모여 일주일을 가득 채울 긍정의 에너지가 됩니다.",
    "생각의 전환이 필요합니다. 문제를 다르게 바라보면 해결책이 보입니다.",
    "몸과 마음을 재충전하기에 완벽한 날입니다. 자신에게 휴식을 선물하세요.",
    "스스로에 대한 믿음이 가장 강력한 무기입니다. 당당하게 나아가세요.",
    "작은 일에 흔들리지 마세요. 당신은 이미 충분히 잘 해내고 있습니다.",
    "기분 좋은 우연이 겹치며 하루 종일 입가에 미소가 떠나지 않을 것입니다.",
    "망설이던 일이 있다면 오늘이 시작하기 가장 좋은 타이밍입니다.",
    "가까운 친구나 가족과의 대화 속에서 마음의 짐을 덜어낼 수 있습니다.",
    "오늘은 금전적인 부분에서 긍정적인 흐름이 감지되는 하루입니다.",
    "익숙한 곳에서 벗어나 새로운 자극을 느껴보는 것이 행운을 부릅니다.",
    "당신의 긍정적인 말 한마디가 주변 세상을 더 밝게 변화시킬 것입니다.",
    "끝까지 포기하지 않는 끈기가 오늘 당신을 빛나는 자리에 앉혀줍니다.",
    "마음 깊이 바라던 소망 중 하나가 은밀하게 현실로 다가오고 있습니다.",
    "오늘은 예술적인 영감과 창의력이 샘솟는 날입니다. 마음껏 표현하세요.",
    "주변의 시선에 신경 쓰지 말고, 오직 당신이 원하는 가치에 집중하세요.",
    "성실하게 걸어온 당신의 발걸음을 우주가 지켜보고 응원하고 있습니다.",
    "뜻밖의 횡재수나 선물이 기다리고 있으니 기대해 보셔도 좋습니다.",
    "지금의 어려움은 더 큰 도약을 위해 에너지를 응축하는 과정일 뿐입니다.",
    "단호하고 명확한 태도가 오해를 줄이고 더 좋은 기회를 만들어줍니다.",
    "자연의 기운을 느끼며 산책을 하면 복잡했던 머리가 맑아질 것입니다.",
    "누군가 당신의 숨은 노력을 알아보고 깊은 감동을 표현할 것입니다.",
    "오늘은 배움에 깊이가 더해지는 날로, 새로운 지식을 습득하기 좋습니다.",
    "마음을 편안히 먹을 때, 꼬여있던 실타래가 자연스럽게 풀려나갑니다.",
    "당신의 따뜻한 배려가 타인은 물론 본인에게도 커다란 축복으로 돌아옵니다."
];

// ==========================================
// 2. LUCKY ITEMS & COLORS
// ==========================================
const LUCKY_ITEMS = [
    "이어폰", "따뜻한 차", "오래된 책", "은반지", "선글라스", 
    "다이어리", "향수", "텀블러", "파란색 볼펜", "손수건", 
    "초콜릿", "미니 거울", "열쇠고리", "소설책", "모자", 
    "손목시계", "립밤", "스마트폰 스트랩", "동전 지갑", "핸드크림"
];

const LUCKY_COLORS = [
    { name: "Sky Blue", hex: "#87CEEB" },
    { name: "Mystic Purple", hex: "#A855F7" },
    { name: "Golden Yellow", hex: "#FBBF24" },
    { name: "Rose Pink", hex: "#F43F5E" },
    { name: "Forest Green", hex: "#10B981" },
    { name: "Indigo Blue", hex: "#4F46E5" },
    { name: "Coral Orange", hex: "#FF6B6B" },
    { name: "Lavender", hex: "#E9D5FF" },
    { name: "Mint Green", hex: "#A7F3D0" },
    { name: "Emerald", hex: "#059669" },
    { name: "Ruby Red", hex: "#DC2626" },
    { name: "Pure White", hex: "#FFFFFF" }
];

// ==========================================
// 3. DETERMINISTIC SEED GENERATOR (LCG)
// ==========================================
function createRandomGenerator(name, birthdate, dateStr) {
    // Generate a simple hash from inputs
    const seedInput = `${name.trim()}_${birthdate}_${dateStr}`;
    let seed = 0;
    for (let i = 0; i < seedInput.length; i++) {
        seed = (seed << 5) - seed + seedInput.charCodeAt(i);
        seed |= 0; // Convert to 32bit integer
    }
    
    // Seed-based pseudo-random generator
    return function() {
        let x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    };
}

// ==========================================
// 4. UI ELEMENT REFERENCES
// ==========================================
const fortuneForm = document.getElementById("fortune-form");
const nameInput = document.getElementById("user-name");
const birthdateInput = document.getElementById("user-birthdate");
const nameError = document.getElementById("name-error");
const birthdateError = document.getElementById("birthdate-error");

const inputView = document.getElementById("input-view");
const loadingView = document.getElementById("loading-view");
const resultView = document.getElementById("result-view");

const loadingText = document.getElementById("loading-text");

// Result placeholders
const resultUserInfo = document.getElementById("result-user-info");
const resultDate = document.getElementById("result-date");
const resultMessage = document.getElementById("result-message");
const overallStars = document.getElementById("overall-stars");
const loveStars = document.getElementById("love-stars");
const moneyStars = document.getElementById("money-stars");
const studyStars = document.getElementById("study-stars");
const healthStars = document.getElementById("health-stars");
const luckyNumberVal = document.getElementById("lucky-number");
const luckyColorPreview = document.getElementById("lucky-color-preview");
const luckyColorText = document.getElementById("lucky-color-text");
const luckyItemVal = document.getElementById("lucky-item");

const resetBtn = document.getElementById("reset-btn");
const shareBtn = document.getElementById("share-btn");

// ==========================================
// 5. VALIDATION UTILITIES
// ==========================================
function validateInputs() {
    let isValid = true;
    
    // Name validation: 1-10 Korean or English letters (including spaces)
    const nameVal = nameInput.value.trim();
    const nameRegex = /^[a-zA-Z가-힣\s]{1,10}$/;
    
    if (!nameVal || !nameRegex.test(nameVal)) {
        nameInput.parentElement.classList.add("invalid");
        isValid = false;
    } else {
        nameInput.parentElement.classList.remove("invalid");
    }
    
    // Birthdate validation: check if valid date and in the past
    const birthdateVal = birthdateInput.value;
    if (!birthdateVal) {
        birthdateInput.parentElement.classList.add("invalid");
        birthdateError.textContent = "생년월일을 선택해주세요.";
        isValid = false;
    } else {
        const selectedDate = new Date(birthdateVal);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate > today) {
            birthdateInput.parentElement.classList.add("invalid");
            birthdateError.textContent = "미래의 날짜는 선택할 수 없습니다.";
            isValid = false;
        } else if (selectedDate.getFullYear() < 1900) {
            birthdateInput.parentElement.classList.add("invalid");
            birthdateError.textContent = "올바른 연도를 입력해주세요 (1900년 이후).";
            isValid = false;
        } else {
            birthdateInput.parentElement.classList.remove("invalid");
        }
    }
    
    return isValid;
}

// Clear error status on input focus/change
nameInput.addEventListener("input", () => {
    nameInput.parentElement.classList.remove("invalid");
});

birthdateInput.addEventListener("change", () => {
    birthdateInput.parentElement.classList.remove("invalid");
});

// ==========================================
// 6. FORTUNE GENERATION & VIEW TRANSITION
// ==========================================
function generateStarHTML(score) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
        if (i <= score) {
            html += `<svg class="star-icon filled" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
        } else {
            html += `<svg class="star-icon empty" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24z"/></svg>`;
        }
    }
    return html;
}

function getFormattedDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return {
        hyphenated: `${year}-${month}-${day}`,
        korean: `${year}년 ${month}월 ${day}일`
    };
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    if (!validateInputs()) return;
    
    // 1. Transition to Loading state
    switchView(inputView, loadingView);
    
    // Play with loading message steps to build suspense
    const loadingMessages = [
        "별자리를 정렬하는 중...",
        "우주의 에너지를 응축하는 중...",
        "운명의 흐름을 읽는 중..."
    ];
    
    let msgIndex = 0;
    const loadingInterval = setInterval(() => {
        msgIndex = (msgIndex + 1) % loadingMessages.length;
        loadingText.textContent = loadingMessages[msgIndex];
    }, 800);

    // 2. Generate data after 2.4s
    setTimeout(() => {
        clearInterval(loadingInterval);
        
        const nameVal = nameInput.value.trim();
        const birthdateVal = birthdateInput.value;
        const today = new Date();
        const dateInfo = getFormattedDate(today);
        
        // Seeded random functions
        const rand = createRandomGenerator(nameVal, birthdateVal, dateInfo.hyphenated);
        
        // Calculate ratings (1 to 5)
        const loveScore = Math.floor(rand() * 5) + 1;
        const moneyScore = Math.floor(rand() * 5) + 1;
        const studyScore = Math.floor(rand() * 5) + 1;
        const healthScore = Math.floor(rand() * 5) + 1;
        
        // Overall score is weighted average, but randomized slightly to keep it mysterious
        const average = (loveScore + moneyScore + studyScore + healthScore) / 4;
        let overallScore = Math.round(average);
        if (overallScore < 1) overallScore = 1;
        if (overallScore > 5) overallScore = 5;
        
        // Select random elements
        const messageIndex = Math.floor(rand() * FORTUNE_MESSAGES.length);
        const colorIndex = Math.floor(rand() * LUCKY_COLORS.length);
        const itemIndex = Math.floor(rand() * LUCKY_ITEMS.length);
        const luckyNum = Math.floor(rand() * 9) + 1; // 1 to 9
        
        // Populate Result Card
        resultUserInfo.textContent = `${nameVal} 님의 오늘의 운세`;
        resultDate.textContent = dateInfo.korean;
        resultMessage.textContent = FORTUNE_MESSAGES[messageIndex];
        
        overallStars.innerHTML = generateStarHTML(overallScore);
        loveStars.innerHTML = generateStarHTML(loveScore);
        moneyStars.innerHTML = generateStarHTML(moneyScore);
        studyStars.innerHTML = generateStarHTML(studyScore);
        healthStars.innerHTML = generateStarHTML(healthScore);
        
        luckyNumberVal.textContent = luckyNum;
        
        const luckyColorObj = LUCKY_COLORS[colorIndex];
        luckyColorPreview.style.backgroundColor = luckyColorObj.hex;
        luckyColorText.textContent = luckyColorObj.name;
        
        luckyItemVal.textContent = LUCKY_ITEMS[itemIndex];
        
        // Switch to Result view
        switchView(loadingView, resultView);
    }, 2400);
}

function switchView(fromView, toView) {
    fromView.classList.remove("active");
    setTimeout(() => {
        fromView.classList.remove("show-block");
        toView.classList.add("show-block");
        // Force reflow
        toView.offsetHeight;
        toView.classList.add("active");
    }, 400); // match transition speed
}

fortuneForm.addEventListener("submit", handleFormSubmit);

// Reset handler
resetBtn.addEventListener("click", () => {
    fortuneForm.reset();
    switchView(resultView, inputView);
});

// ==========================================
// 7. SHARE & IMAGE EXPORT FUNCTIONALITY
// ==========================================
shareBtn.addEventListener("click", async () => {
    // Add loading text on button
    const originalText = shareBtn.innerHTML;
    shareBtn.innerHTML = "<span>이미지 생성 중...</span>";
    shareBtn.disabled = true;

    try {
        // Dynamic loading of html2canvas from CDN if not already loaded
        if (typeof html2canvas === "undefined") {
            await loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
        }
        
        const cardToCapture = document.getElementById("shareable-card");
        
        // Set standard options for html2canvas to ensure good quality
        const canvas = await html2canvas(cardToCapture, {
            scale: 2, // High DPI
            useCORS: true,
            backgroundColor: "#F8F7FF", // Ensure background color matches PRD spec
            borderRadius: 24,
            logging: false
        });
        
        // Download logic
        const imageURL = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.href = imageURL;
        downloadLink.download = `${nameInput.value.trim()}_오늘의운세.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        
        showToast("결과 카드가 이미지로 저장되었습니다!");
    } catch (error) {
        console.error("Capture failed: ", error);
        // Fallback for browsers that don't support downloading (e.g. some in-app browsers)
        showToast("이미지 저장에 실패했습니다. 화면을 캡처해서 공유해주세요!");
    } finally {
        shareBtn.innerHTML = originalText;
        shareBtn.disabled = false;
    }
});

// Helper to inject script tags
function loadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

// Simple Toast Notification
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast-message";
    toast.textContent = message;
    
    // Style toast on the fly to avoid CSS overhead
    Object.assign(toast.style, {
        position: "fixed",
        bottom: "40px",
        left: "50%",
        transform: "translateX(-50%) translateY(20px)",
        backgroundColor: "rgba(15, 12, 32, 0.95)",
        color: "#fff",
        padding: "0.85rem 1.75rem",
        borderRadius: "30px",
        fontSize: "0.9rem",
        fontWeight: "500",
        boxShadow: "0 10px 25px rgba(124, 58, 237, 0.4)",
        border: "1px solid rgba(168, 85, 247, 0.4)",
        opacity: "0",
        transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        zIndex: "9999",
        textAlign: "center",
        pointerEvents: "none"
    });
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.transform = "translateX(-50%) translateY(0)";
        toast.style.opacity = "1";
    }, 50);
    
    // Animate out
    setTimeout(() => {
        toast.style.transform = "translateX(-50%) translateY(20px)";
        toast.style.opacity = "0";
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 400);
    }, 3000);
}
