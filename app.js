// 配置數據（內嵌，避免CORS問題）
const config = {
  "quiz": {
    "title": "壓力爆表時，你的潛意識需要哪種照顧型靈魂？",
    "subtitle": "透過8道題目，快速自我覺察面對壓力時的狀態與需求",
    "totalQuestions": 8
  },
  "questions": [
    {
      "id": "Q1",
      "title": "當你感到心累時，你最需要的是？",
      "options": [
        {
          "key": "A",
          "text": "去體驗點新鮮的事物，換個場景或做點突破",
          "type": "adventurer"
        },
        {
          "key": "B",
          "text": "一個能真正懂你心情的人好好陪你聊聊",
          "type": "connector"
        },
        {
          "key": "C",
          "text": "一段安靜獨處時間，點蠟燭、泡澡或聽音樂",
          "type": "healer"
        },
        {
          "key": "D",
          "text": "把事情理一理，讓一切重新回到掌控中",
          "type": "guardian"
        }
      ]
    },
    {
      "id": "Q2",
      "title": "你對「幸福感」的想像哪一種？",
      "options": [
        {
          "key": "A",
          "text": "可以自在呼吸，有空間欣賞生活的小美好",
          "type": "healer"
        },
        {
          "key": "B",
          "text": "全心投入一件事，感覺自己在發光",
          "type": "adventurer"
        },
        {
          "key": "C",
          "text": "被理解、被接納，有人在你需要時就在身邊",
          "type": "connector"
        },
        {
          "key": "D",
          "text": "每天都有明確節奏，該做什麼心裡有數",
          "type": "guardian"
        }
      ]
    },
    {
      "id": "Q3",
      "title": "你對「人際關係」最在意的是？",
      "options": [
        {
          "key": "A",
          "text": "有深度、有情感連結，而不是表面社交",
          "type": "connector"
        },
        {
          "key": "B",
          "text": "對方懂得尊重界線與規則，互動要有邊界",
          "type": "guardian"
        },
        {
          "key": "C",
          "text": "可以一起探索世界、腦力激盪、玩出火花",
          "type": "adventurer"
        },
        {
          "key": "D",
          "text": "關係自然、溫柔，能互相欣賞彼此的節奏",
          "type": "healer"
        }
      ]
    },
    {
      "id": "Q4",
      "title": "如果生活變得混亂失序，你最容易出現的反應是？",
      "options": [
        {
          "key": "A",
          "text": "身心俱疲，覺得世界太吵太滿，需要安靜",
          "type": "healer"
        },
        {
          "key": "B",
          "text": "很焦慮，開始想辦法重新建立掌控",
          "type": "guardian"
        },
        {
          "key": "C",
          "text": "感覺沒人理解自己，更加封閉或渴望依賴",
          "type": "connector"
        },
        {
          "key": "D",
          "text": "感到無趣無感，想找些刺激來喚醒自己",
          "type": "adventurer"
        }
      ]
    },
    {
      "id": "Q5",
      "title": "你最容易感動的瞬間是？",
      "options": [
        {
          "key": "A",
          "text": "深夜裡有人靜靜聽你說話、不評斷",
          "type": "connector"
        },
        {
          "key": "B",
          "text": "突破某件事、感受到自己的成長與燃燒",
          "type": "adventurer"
        },
        {
          "key": "C",
          "text": "終於把混亂處理好，一切回到穩定",
          "type": "guardian"
        },
        {
          "key": "D",
          "text": "一杯茶、一道光、一段文字剛好打到心底",
          "type": "healer"
        }
      ]
    },
    {
      "id": "Q6",
      "title": "你渴望的生活節奏像是？",
      "options": [
        {
          "key": "A",
          "text": "有留白、有質感、有療癒感",
          "type": "healer"
        },
        {
          "key": "B",
          "text": "有條理、有選擇、有安全感",
          "type": "guardian"
        },
        {
          "key": "C",
          "text": "一直在學習與創造中保持熱度",
          "type": "adventurer"
        },
        {
          "key": "D",
          "text": "有情感陪伴、有被理解的日常",
          "type": "connector"
        }
      ]
    },
    {
      "id": "Q7",
      "title": "當你完成一件事時，最有成就感的是？",
      "options": [
        {
          "key": "A",
          "text": "一切按部就班、如預期發展，沒有閃失",
          "type": "guardian"
        },
        {
          "key": "B",
          "text": "那件事讓人更懂你，你們之間更靠近了",
          "type": "connector"
        },
        {
          "key": "C",
          "text": "你是在不逼迫自己的狀態下，平衡地完成",
          "type": "healer"
        },
        {
          "key": "D",
          "text": "你突破自己的極限或發現新的靈感",
          "type": "adventurer"
        }
      ]
    },
    {
      "id": "Q8",
      "title": "你最常對自己的提醒或內在獨白是？",
      "options": [
        {
          "key": "A",
          "text": "「先弄清楚，再決定比較安心。」",
          "type": "guardian"
        },
        {
          "key": "B",
          "text": "「去試試看吧，別讓好奇心熄掉。」",
          "type": "adventurer"
        },
        {
          "key": "C",
          "text": "「沒關係，有人懂你就夠了。」",
          "type": "connector"
        },
        {
          "key": "D",
          "text": "「慢一點也沒關係，好好照顧自己。」",
          "type": "healer"
        }
      ]
    }
  ],
  "resultTypes": {
    "adventurer": {
      "id": "adventurer",
      "title": "尋光冒險家",
      "description": [
        "你是一個充滿好奇心和冒險精神的人，總是渴望嘗試新事物、探索未知領域。",
        "面對壓力時，你真正需要的是能夠突破現狀、找到新的靈感和成長機會。你相信「去試試看吧，別讓好奇心熄掉」，這是你生活的座右銘。",
        "你的優點是充滿創造力和勇氣，能為周圍的人帶來靈感和活力。但也要注意，有時候過度追求新鮮感可能會讓你忽略當下的穩定與深度。",
        "你適合透過成長類課程、挑戰計畫、創造力或職涯探索來照顧自己的靈魂。"
      ],
      "services": [
        {
          "title": "成長探索課程",
          "description": "透過挑戰與突破，重新點燃你的創造力",
          "link": "#"
        },
        {
          "title": "職涯發展工作坊",
          "description": "探索新的可能性，找到屬於你的發光之路",
          "link": "#"
        }
      ]
    },
    "healer": {
      "id": "healer",
      "title": "溫柔療癒者",
      "description": [
        "你是一個需要安靜與療癒空間的人，面對壓力時最渴望的是能夠慢下來、好好照顧自己。",
        "你相信「慢一點也沒關係，好好照顧自己」，這是你內在的智慧。你懂得自我照顧的重要性，也明白每個人都有自己的節奏。",
        "你的優點是能夠創造寧靜與療癒的氛圍，讓自己和他人都有機會重新充電。但要注意，有時候過度封閉可能會錯失與他人深度連結的機會。",
        "你適合透過身心照顧、情緒書寫工作坊、自我照顧課程來滋養自己的靈魂。"
      ],
      "services": [
        {
          "title": "身心照顧工作坊",
          "description": "在安靜中找回自己的節奏與平衡",
          "link": "#"
        },
        {
          "title": "情緒書寫課程",
          "description": "透過書寫，溫柔地安放自己的情緒",
          "link": "#"
        }
      ]
    },
    "guardian": {
      "id": "guardian",
      "title": "節奏守護者",
      "description": [
        "你是一個重視秩序與掌控感的人，面對壓力時最需要的是重新建立結構與安全感。",
        "你的內在提醒是「先弄清楚，再決定比較安心」，這反映了你對確定性的渴望。你擅長規劃與執行，能夠為自己和他人創造穩定的環境。",
        "你的優點是可靠、有條理，能夠幫助他人建立秩序感。但要注意，有時候過度追求控制可能會讓你錯失靈活應變的機會。",
        "你適合透過時間管理、目標設定、壓力管理系統化課程來強化自己的節奏感。"
      ],
      "services": [
        {
          "title": "時間管理系統課程",
          "description": "建立屬於你的節奏與掌控感",
          "link": "#"
        },
        {
          "title": "目標設定工作坊",
          "description": "有條理地規劃，讓一切回到掌控中",
          "link": "#"
        }
      ]
    },
    "connector": {
      "id": "connector",
      "title": "深度連結者",
      "description": [
        "你是一個重視情感連結與被理解的人，面對壓力時最需要的是能夠與他人建立深度的連結與陪伴。",
        "你相信「沒關係，有人懂你就夠了」，這顯示你對理解和支持的渴望。你擅長傾聽和共情，是朋友和家人的情感支柱。",
        "你的優點是溫暖、善解人意，能夠創造讓他人感到被接納的環境。但要注意，有時候過度承擔他人的情緒可能會讓你忽略自己的需求。",
        "你適合透過團體課程、共學圈、對談型服務來滿足你對深度連結的渴望。"
      ],
      "services": [
        {
          "title": "團體共學圈",
          "description": "在深度對話中，找到真正懂你的人",
          "link": "https://docs.google.com/forms/d/e/1FAIpQLSczAtTEmniDo0AT-b5BMAQGUwqrSzJ04oRS8czib85UTSJXIQ/viewform"
        },
        {
          "title": "對談諮詢服務",
          "description": "被理解、被接納，有人在你需要時就在身邊",
          "link": "https://switchmind.com.tw/waker/"
        }
      ]
    }
  },
  "settings": {
    "tieBreaker": ["healer", "connector", "adventurer", "guardian"]
  }
};

// 應用狀態
let currentQuestionIndex = 0;
let answers = [];
let userName = '';
let userEmail = '';

// Google Sheet 設定（請替換為你的 Google Apps Script Web App URL）
// 注意：這裡需要的是 Web App URL，不是 Google Sheets 的編輯連結
// 請參考 GOOGLE_SHEET_SETUP.md 的說明來設定
// 如果暫時不需要連接 Google Sheet，可以保持為空字串 ''
// ⚠️ 重要：這裡需要的是 Web App URL，不是 Google Sheets 的編輯連結！
// 請按照「如何獲取WebAppURL.md」的說明來設定
// 正確格式：'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'
// 錯誤格式：'https://docs.google.com/spreadsheets/d/.../edit'（這是編輯連結，無法接收數據）
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbydlo49Oto8BeVq86JFxUjP27POY1JE-QCziSiAXKYR-rC_kXy3LHcBJviilolx4v8wQw/exec'; // 請填入你的 Web App URL

// DOM 元素
let landingPage, quizPage, resultPage;
let startBtn, nextBtn, restartBtn, shareBtn;
let userEmailInput, userNameInput;
let questionNumber, questionText, optionsContainer;
let progressFill, progressText;
let resultTitle, resultDescription, resultIllustration, servicesList;

// 初始化
function init() {
    try {
        // 獲取DOM元素
        getDOMElements();

        // 設置初始內容
        setupInitialContent();

        // 綁定事件
        bindEvents();

        console.log('測驗初始化完成');
    } catch (error) {
        console.error('初始化錯誤：', error);
        alert('載入測驗時發生錯誤，請重新整理頁面。\n錯誤：' + error.message);
    }
}

// 獲取DOM元素
function getDOMElements() {
    landingPage = document.getElementById('landing-page');
    quizPage = document.getElementById('quiz-page');
    resultPage = document.getElementById('result-page');

    startBtn = document.getElementById('start-btn');
    nextBtn = document.getElementById('next-btn');
    restartBtn = document.getElementById('restart-btn');
    shareBtn = document.getElementById('share-btn');

    userEmailInput = document.getElementById('user-email');
    userNameInput = document.getElementById('user-name');

    questionNumber = document.getElementById('question-number');
    questionText = document.getElementById('question-text');
    optionsContainer = document.getElementById('options-container');

    progressFill = document.getElementById('progress-fill');
    progressText = document.getElementById('progress-text');

    resultTitle = document.getElementById('result-title');
    resultDescription = document.getElementById('result-description');
    resultIllustration = document.getElementById('result-illustration');
    servicesList = document.getElementById('services-list');
}

// 設置初始內容
function setupInitialContent() {
    if (config && config.quiz) {
        const titleEl = document.getElementById('quiz-title');
        const subtitleEl = document.getElementById('quiz-subtitle');
        if (titleEl) titleEl.textContent = config.quiz.title;
        if (subtitleEl) subtitleEl.textContent = config.quiz.subtitle;
    }
}

// 綁定事件
function bindEvents() {
    if (!startBtn) {
        console.error('開始按鈕未找到');
        alert('系統錯誤：無法找到開始按鈕');
        return;
    }

    console.log('綁定開始按鈕事件');
    startBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('開始按鈕被點擊');
        startQuiz();
    });

    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
    }
    if (restartBtn) {
        restartBtn.addEventListener('click', restartQuiz);
    }
    if (shareBtn) {
        shareBtn.addEventListener('click', shareResult);
    }

    // Enter鍵提交
    if (userEmailInput) {
        userEmailInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                startQuiz();
            }
        });
    }
    if (userNameInput) {
        userNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                startQuiz();
            }
        });
    }
}

// Email驗證
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 開始測驗
function startQuiz() {
    try {
        // 驗證Email
        if (!userEmailInput) {
            console.error('userEmailInput 元素未找到');
            alert('系統錯誤：無法找到Email輸入框');
            return;
        }

        userEmail = userEmailInput.value.trim();
        if (!userEmail || !isValidEmail(userEmail)) {
            alert('請輸入有效的Email地址');
            userEmailInput.focus();
            return;
        }

        userName = userNameInput ? (userNameInput.value.trim() || '你') : '你';
        currentQuestionIndex = 0;
        answers = [];

        showPage('quiz-page');
        displayQuestion();

        trackEvent('quiz_started', { userName, userEmail });
    } catch (error) {
        console.error('開始測驗時發生錯誤：', error);
        alert('開始測驗時發生錯誤：' + error.message);
    }
}

// 顯示題目
function displayQuestion() {
    if (!config || !config.questions) return;

    const question = config.questions[currentQuestionIndex];
    const totalQuestions = config.questions.length;

    // 更新題號和題目
    questionNumber.textContent = question.id;
    questionText.textContent = question.title;

    // 更新進度條
    const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = `Q${currentQuestionIndex + 1} / ${totalQuestions}`;

    // 清空選項容器
    optionsContainer.innerHTML = '';

    // 創建選項按鈕
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.setAttribute('data-key', option.key);
        optionBtn.setAttribute('data-type', option.type);
        
        // 選項內容
        const optionContent = document.createElement('div');
        optionContent.className = 'option-content';
        
        const optionKey = document.createElement('span');
        optionKey.className = 'option-key';
        optionKey.textContent = option.key;
        
        const optionText = document.createElement('span');
        optionText.className = 'option-text';
        optionText.textContent = option.text;
        
        optionContent.appendChild(optionKey);
        optionContent.appendChild(optionText);
        optionBtn.appendChild(optionContent);

        // 點擊事件
        optionBtn.addEventListener('click', () => selectOption(option.key, option.type, index));

        optionsContainer.appendChild(optionBtn);
    });

    // 如果已經選過這題，顯示選中的狀態
    if (answers[currentQuestionIndex]) {
        const selectedKey = answers[currentQuestionIndex].key;
        const selectedBtn = optionsContainer.querySelector(`[data-key="${selectedKey}"]`);
        if (selectedBtn) {
            selectedBtn.classList.add('selected');
        }
    }
}

// 選擇選項
function selectOption(key, type, index) {
    // 移除所有選中狀態
    const allOptions = optionsContainer.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.classList.remove('selected'));

    // 添加選中狀態
    const selectedBtn = optionsContainer.querySelector(`[data-key="${key}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('selected');
    }

    // 保存答案
    answers[currentQuestionIndex] = { key, type };

    // 追蹤：選擇答案
    trackEvent('answer_selected', {
        question: currentQuestionIndex + 1,
        option: key,
        type: type
    });

    // 自動進入下一題（或顯示下一題按鈕）
    setTimeout(() => {
        nextQuestion();
    }, 300);
}

// 下一題
function nextQuestion() {
    // 檢查是否已選擇
    if (!answers[currentQuestionIndex]) {
        // 可以顯示提示，但這裡我們允許自動跳轉
        return;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < config.questions.length) {
        displayQuestion();
    } else {
        showResult();
    }
}

// 顯示結果
function showResult() {
    showPage('result-page');

    // 計算結果
    const resultType = calculateResult();

    // 獲取結果資料
    const result = config.resultTypes[resultType];

    if (!result) {
        console.error('找不到結果類型：', resultType);
        return;
    }

    // 顯示結果
    resultTitle.textContent = result.title;

    // 顯示描述
    resultDescription.innerHTML = '';
    result.description.forEach((paragraph, index) => {
        const p = document.createElement('p');
        p.textContent = paragraph;
        if (index === 0) {
            p.className = 'result-intro';
        }
        resultDescription.appendChild(p);
    });

    // 顯示推薦服務
    servicesList.innerHTML = '';
    if (result.services && result.services.length > 0) {
        result.services.forEach(service => {
            const serviceCard = document.createElement('div');
            serviceCard.className = 'service-card';
            
            const serviceTitle = document.createElement('h4');
            serviceTitle.className = 'service-title';
            serviceTitle.textContent = service.title;
            
            const serviceDesc = document.createElement('p');
            serviceDesc.className = 'service-desc';
            serviceDesc.textContent = service.description;
            
            const serviceLink = document.createElement('a');
            serviceLink.className = 'service-link';
            serviceLink.href = service.link;
            serviceLink.target = '_blank';
            serviceLink.rel = 'noopener noreferrer';
            serviceLink.textContent = '了解更多';
            serviceLink.addEventListener('click', (e) => {
                trackEvent('service_clicked', {
                    resultType: resultType,
                    serviceTitle: service.title
                });
            });
            
            serviceCard.appendChild(serviceTitle);
            serviceCard.appendChild(serviceDesc);
            serviceCard.appendChild(serviceLink);
            servicesList.appendChild(serviceCard);
        });
    }

    // 追蹤：完成測驗
    trackEvent('quiz_completed', {
        resultType: resultType,
        resultTitle: result.title,
        userName: userName,
        userEmail: userEmail
    });

    // 發送數據到Google Sheet
    sendToGoogleSheet(resultType, result.title);
}

// 計算結果
function calculateResult() {
    // 統計每種類型的數量
    const typeCounts = {};
    
    answers.forEach(answer => {
        if (answer && answer.type) {
            typeCounts[answer.type] = (typeCounts[answer.type] || 0) + 1;
        }
    });

    // 找出最多的類型
    let maxCount = 0;
    let resultType = null;

    for (const [type, count] of Object.entries(typeCounts)) {
        if (count > maxCount) {
            maxCount = count;
            resultType = type;
        }
    }

    // 處理平手情況（使用優先順序）
    if (maxCount === 0) {
        // 如果沒有答案，使用預設
        resultType = config.settings.tieBreaker[0];
    } else {
        // 檢查是否有平手
        const tiedTypes = Object.entries(typeCounts)
            .filter(([type, count]) => count === maxCount)
            .map(([type]) => type);

        if (tiedTypes.length > 1) {
            // 使用優先順序決定
            for (const priorityType of config.settings.tieBreaker) {
                if (tiedTypes.includes(priorityType)) {
                    resultType = priorityType;
                    break;
                }
            }
        }
    }

    return resultType;
}

// 重新開始
function restartQuiz() {
    currentQuestionIndex = 0;
    answers = [];
    userEmailInput.value = '';
    userNameInput.value = '';
    userEmail = '';
    userName = '';
    showPage('landing-page');
    
    trackEvent('quiz_restarted');
}

// 分享結果
function shareResult() {
    const resultType = calculateResult();
    const result = config.resultTypes[resultType];
    
    const shareText = `我的照顧型靈魂是「${result.title}」\n\n${result.description[0]}\n\n來測驗看看你的類型：${window.location.href}`;

    // 嘗試使用 Web Share API
    if (navigator.share) {
        navigator.share({
            title: '我的照顧型靈魂測驗結果',
            text: shareText
        }).catch(err => {
            console.log('分享失敗：', err);
            copyToClipboard(shareText);
        });
    } else {
        // 降級到複製到剪貼板
        copyToClipboard(shareText);
    }

    trackEvent('result_shared', { resultType });
}

// 複製到剪貼板
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            alert('結果已複製到剪貼板！');
        }).catch(err => {
            console.error('複製失敗：', err);
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

// 降級複製方法
function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        alert('結果已複製到剪貼板！');
    } catch (err) {
        console.error('複製失敗：', err);
        alert('無法複製，請手動複製以下文字：\n\n' + text);
    }
    document.body.removeChild(textarea);
}

// 切換頁面
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// 發送數據到Google Sheet
function sendToGoogleSheet(resultType, resultTitle) {
    if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL.trim() === '') {
        console.log('Google Sheet URL未設定，跳過數據發送');
        return;
    }

    // 準備數據
    const data = {
        timestamp: new Date().toISOString(),
        email: userEmail || '',
        name: userName || '',
        resultType: resultType || '',
        resultTitle: resultTitle || '',
        answers: JSON.stringify(answers.map((answer, index) => ({
            question: config.questions[index].id,
            questionTitle: config.questions[index].title,
            selectedKey: answer.key,
            selectedType: answer.type
        })))
    };

    // 檢查數據
    console.log('準備發送的數據：', data);

    // 將數據轉換為URL參數
    const params = new URLSearchParams();
    Object.keys(data).forEach(key => {
        if (data[key] !== null && data[key] !== undefined) {
            params.append(key, String(data[key]));
        }
    });

    // 檢查URL格式
    let url;
    if (GOOGLE_SHEET_URL.startsWith('http://') || GOOGLE_SHEET_URL.startsWith('https://')) {
        // 完整的URL
        url = `${GOOGLE_SHEET_URL}?${params.toString()}`;
    } else {
        // 如果只是ID，提示錯誤
        console.error('錯誤：GOOGLE_SHEET_URL 必須是完整的 Web App URL，不是 ID');
        console.error('請按照 GOOGLE_SHEET_SETUP.md 的說明設定完整的 URL');
        return;
    }

    console.log('發送URL：', url);
    
    // 使用圖片載入方式發送（最兼容的方式）
    const img = new Image();
    img.onload = function() {
        console.log('數據已成功發送到Google Sheet');
    };
    img.onerror = function() {
        console.error('發送數據到Google Sheet失敗');
    };
    img.src = url;
    img.style.display = 'none';
    document.body.appendChild(img);
    
    // 清理
    setTimeout(() => {
        if (img.parentNode) {
            document.body.removeChild(img);
        }
    }, 2000);
}

// 追蹤事件（GA / 分析）
function trackEvent(eventName, params = {}) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, params);
    }

    // Google Analytics Universal
    if (typeof ga !== 'undefined') {
        ga('send', 'event', 'Quiz', eventName, JSON.stringify(params));
    }

    // 自定義追蹤（可以發送到自己的API）
    console.log('追蹤事件：', eventName, params);
}

// 當DOM載入完成後初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

