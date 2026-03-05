// 游戏核心逻辑

// 巴氏刷牙法步骤
const brushingSteps = [
    {
        title: "步骤 1: 刷外侧",
        description: "将牙刷与牙齿呈45度角，小幅度水平震颤，从上到下刷",
        frontImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20brushing%20teeth%20outer%20surface%20front%20view%20red%20lips%20blue%20toothbrush%20white%20teeth&image_size=square_hd",
        sideImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20brushing%20teeth%20outer%20surface%20side%20view%20red%20lips%20blue%20toothbrush%20white%20teeth&image_size=square_hd"
    },
    {
        title: "步骤 2: 刷内侧",
        description: "同样45度角，小幅度水平震颤，从下到上刷",
        frontImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20brushing%20teeth%20inner%20surface%20front%20view%20red%20lips%20blue%20toothbrush%20white%20teeth&image_size=square_hd",
        sideImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20brushing%20teeth%20inner%20surface%20side%20view%20red%20lips%20blue%20toothbrush%20white%20teeth&image_size=square_hd"
    },
    {
        title: "步骤 3: 刷咬合面",
        description: "来回刷洗牙齿的咬合面",
        frontImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20brushing%20teeth%20biting%20surface%20front%20view%20red%20lips%20blue%20toothbrush%20white%20teeth&image_size=square_hd",
        sideImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20brushing%20teeth%20biting%20surface%20side%20view%20red%20lips%20blue%20toothbrush%20white%20teeth&image_size=square_hd"
    },
    {
        title: "步骤 4: 刷舌头",
        description: "轻柔刷洗舌头表面，去除细菌",
        frontImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20brushing%20tongue%20front%20view%20red%20lips%20blue%20toothbrush%20white%20teeth&image_size=square_hd",
        sideImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20brushing%20tongue%20side%20view%20red%20lips%20blue%20toothbrush%20white%20teeth&image_size=square_hd"
    }
];

// 当前步骤索引
let currentStep = 0;
// 倒计时时间（秒）
let countdown = 30;
// 定时器ID
let timerId = null;
// 游戏是否开始
let isGameStarted = false;

// DOM元素
const stepTitle = document.getElementById('step-title');
const stepDescription = document.getElementById('step-description');
const frontAnimation = document.getElementById('front-animation');
const sideAnimation = document.getElementById('side-animation');
const timer = document.getElementById('timer');
const nextBtn = document.getElementById('next-btn');
const checkInBtn = document.getElementById('check-in-btn');
const checkInModal = document.getElementById('check-in-modal');
const checkInList = document.getElementById('check-in-list');
const closeBtn = document.querySelector('.close-btn');
const startPage = document.getElementById('start-page');
const brushingPage = document.getElementById('brushing-page');
const endPage = document.getElementById('end-page');
const startGameBtn = document.getElementById('start-game-btn');
const restartBtn = document.getElementById('restart-btn');
const countNumber = document.getElementById('count-number');

// 初始化游戏
function initGame() {
    updateStep();
    loadCheckInRecords();
    updateMonthlyCount();
}

// 更新步骤信息
function updateStep() {
    const step = brushingSteps[currentStep];
    stepTitle.textContent = step.title;
    stepDescription.textContent = step.description;
    
    // 更新图片
    document.getElementById('front-animation').src = step.frontImage;
    document.getElementById('side-animation').src = step.sideImage;
    
    countdown = 30;
    timer.textContent = countdown;
    
    // 禁用下一步按钮
    nextBtn.disabled = true;
    
    // 开始倒计时
    startCountdown();
}

// 开始倒计时
function startCountdown() {
    if (timerId) {
        clearInterval(timerId);
    }
    
    isGameStarted = true;
    
    // 播放背景音乐
    backgroundMusic.play().catch(e => console.log('背景音乐播放失败:', e));
    // 播放刷牙音效
    brushSound.loop = true;
    brushSound.play().catch(e => console.log('刷牙音效播放失败:', e));
    
    timerId = setInterval(() => {
        countdown--;
        timer.textContent = countdown;
        
        if (countdown <= 0) {
            clearInterval(timerId);
            isGameStarted = false;
            nextBtn.disabled = false;
            
            // 停止刷牙音效
            brushSound.pause();
            brushSound.currentTime = 0;
            
            // 如果是最后一步，完成刷牙
            if (currentStep === brushingSteps.length - 1) {
                completeBrushing();
            }
        }
    }, 1000);
}

// 完成刷牙
function completeBrushing() {
    saveCheckInRecord();
    updateMonthlyCount();
    
    // 停止所有音频
    backgroundMusic.pause();
    brushSound.pause();
    brushSound.currentTime = 0;
    
    showPage('end-page');
}

// 保存打卡记录
function saveCheckInRecord() {
    const now = new Date();
    const record = {
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
        month: now.getMonth() + 1,
        year: now.getFullYear()
    };
    
    // 从本地存储获取现有记录
    let records = JSON.parse(localStorage.getItem('brushingRecords') || '[]');
    records.push(record);
    
    // 保存回本地存储
    localStorage.setItem('brushingRecords', JSON.stringify(records));
    
    // 更新打卡记录列表
    loadCheckInRecords();
}

// 音频元素
const backgroundMusic = document.getElementById('background-music');
const brushSound = document.getElementById('brush-sound');

// 日历相关变量
let currentCalendarDate = new Date();

// 加载打卡记录（日历模式）
function loadCheckInRecords() {
    generateCalendar(currentCalendarDate);
}

// 生成日历
function generateCalendar(date) {
    const calendarContainer = document.getElementById('check-in-calendar');
    const records = JSON.parse(localStorage.getItem('brushingRecords') || '[]');
    
    // 清空日历
    calendarContainer.innerHTML = '';
    
    // 获取月份信息
    const year = date.getFullYear();
    const month = date.getMonth();
    
    // 创建日历头部
    const header = document.createElement('div');
    header.className = 'calendar-header';
    
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '上一月';
    prevBtn.addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
        generateCalendar(currentCalendarDate);
    });
    
    const monthTitle = document.createElement('div');
    monthTitle.className = 'calendar-month';
    monthTitle.textContent = `${year}年${month + 1}月`;
    
    const nextBtn = document.createElement('button');
    nextBtn.textContent = '下一月';
    nextBtn.addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
        generateCalendar(currentCalendarDate);
    });
    
    header.appendChild(prevBtn);
    header.appendChild(monthTitle);
    header.appendChild(nextBtn);
    calendarContainer.appendChild(header);
    
    // 创建日历网格
    const grid = document.createElement('div');
    grid.className = 'calendar-grid';
    
    // 添加星期标题
    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    weekdays.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day weekday';
        dayElement.textContent = day;
        grid.appendChild(dayElement);
    });
    
    // 获取当月第一天
    const firstDay = new Date(year, month, 1);
    // 获取当月最后一天
    const lastDay = new Date(year, month + 1, 0);
    // 获取当月第一天是星期几
    const startDate = firstDay.getDay();
    // 获取当月天数
    const daysInMonth = lastDay.getDate();
    
    // 获取上个月最后一天
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    
    // 添加上个月的日期
    for (let i = startDate - 1; i >= 0; i--) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day other-month';
        dayElement.textContent = prevMonthLastDay - i;
        grid.appendChild(dayElement);
    }
    
    // 添加当月的日期
    for (let i = 1; i <= daysInMonth; i++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = i;
        
        // 检查是否有打卡记录
        const checkDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        const hasCheckIn = records.some(record => {
            const recordDate = new Date(record.date);
            return recordDate.getFullYear() === year && 
                   recordDate.getMonth() === month && 
                   recordDate.getDate() === i;
        });
        
        if (hasCheckIn) {
            dayElement.classList.add('has-check-in');
        }
        
        grid.appendChild(dayElement);
    }
    
    // 添加下个月的日期
    const remainingDays = 42 - (startDate + daysInMonth); // 6行7列共42天
    for (let i = 1; i <= remainingDays; i++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day other-month';
        dayElement.textContent = i;
        grid.appendChild(dayElement);
    }
    
    calendarContainer.appendChild(grid);
    
    // 如果没有记录，显示提示
    if (records.length === 0) {
        const emptyMessage = document.createElement('div');
        emptyMessage.textContent = '还没有打卡记录，开始刷牙吧！';
        emptyMessage.style.textAlign = 'center';
        emptyMessage.style.color = '#666';
        emptyMessage.style.padding = '20px';
        emptyMessage.style.gridColumn = '1 / -1';
        grid.appendChild(emptyMessage);
    }
}

// 更新本月刷牙次数
function updateMonthlyCount() {
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    
    let records = JSON.parse(localStorage.getItem('brushingRecords') || '[]');
    let monthlyRecords = records.filter(record => {
        return record.month === currentMonth && record.year === currentYear;
    });
    
    countNumber.textContent = monthlyRecords.length;
}

// 显示指定页面
function showPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示指定页面
    document.getElementById(pageId).classList.add('active');
}

// 事件监听器
nextBtn.addEventListener('click', () => {
    if (currentStep < brushingSteps.length - 1) {
        currentStep++;
        updateStep();
    }
});

checkInBtn.addEventListener('click', () => {
    checkInModal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    checkInModal.style.display = 'none';
});

// 点击弹窗外部关闭
window.addEventListener('click', (e) => {
    if (e.target === checkInModal) {
        checkInModal.style.display = 'none';
    }
});

// 开始游戏按钮
startGameBtn.addEventListener('click', () => {
    currentStep = 0;
    updateStep();
    showPage('brushing-page');
});

// 重新开始按钮
restartBtn.addEventListener('click', () => {
    currentStep = 0;
    updateStep();
    showPage('start-page');
});

// 初始化游戏
initGame();