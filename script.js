// إعدادات المواعيد (اليوم 27 من كل شهر ميلادي)
const targetDay = 27;

function getNextTargetDate(day) {
    const now = new Date();
    let targetDate = new Date(now.getFullYear(), now.getMonth(), day, 0, 0, 0);

    // دالة مساعدة لتطبيق تعديل عطلة نهاية الأسبوع
    function applyWeekendAdjustment(date) {
        const adjustedDate = new Date(date);
        const dayOfWeek = adjustedDate.getDay();
        if (dayOfWeek === 5) { // الجمعة
            adjustedDate.setDate(adjustedDate.getDate() - 1); // تقديم للخميس
        } else if (dayOfWeek === 6) { // السبت
            adjustedDate.setDate(adjustedDate.getDate() + 1); // تأخير للأحد
        }
        return adjustedDate;
    }

    // تطبيق التعديل على تاريخ الشهر الحالي
    let adjustedTargetDate = applyWeekendAdjustment(targetDate);

    // إذا مر الموعد المعدل في الشهر الحالي، ننتقل للشهر القادم
    if (now.getTime() > adjustedTargetDate.getTime()) {
        const nextMonthTarget = new Date(now.getFullYear(), now.getMonth() + 1, day, 0, 0, 0);
        adjustedTargetDate = applyWeekendAdjustment(nextMonthTarget);
    }

    return adjustedTargetDate;
}

function updateCountdown() {
    const now = new Date().getTime();

    // حساب الموعد القادم (نفس الموعد للرواتب والمكافآت)
    const nextDate = getNextTargetDate(targetDay).getTime();

    // حساب الفارق
    const distance = nextDate - now;

    // حساب الأيام، الساعات، الدقائق، الثواني
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // تنسيق الأرقام (إضافة صفر على اليسار إذا كان الرقم أقل من 10)
    const formatNumber = (num) => num < 10 ? `0${num}` : num;

    // تحديث واجهة المستخدم لرواتب الموظفين
    document.getElementById('sal-days').innerText = formatNumber(days);
    document.getElementById('sal-hours').innerText = formatNumber(hours);
    document.getElementById('sal-minutes').innerText = formatNumber(minutes);
    document.getElementById('sal-seconds').innerText = formatNumber(seconds);

    // تحديث واجهة المستخدم للمكافآت الجامعية
    document.getElementById('stip-days').innerText = formatNumber(days);
    document.getElementById('stip-hours').innerText = formatNumber(hours);
    document.getElementById('stip-minutes').innerText = formatNumber(minutes);
    document.getElementById('stip-seconds').innerText = formatNumber(seconds);

    // حساب النسبة المئوية للتقدم (بافتراض أن الدورة 30 يوماً)
    const totalDays = 30;
    const daysPassed = totalDays - days;
    let progressPercentage = (daysPassed / totalDays) * 100;

    // تحديد النسبة بين 0 و 100
    progressPercentage = Math.max(0, Math.min(100, progressPercentage));

    document.getElementById('salary-progress').style.width = `${progressPercentage}%`;
    document.getElementById('stipend-progress').style.width = `${progressPercentage}%`;
}

// تحديث العداد كل ثانية
setInterval(updateCountdown, 1000);

// تشغيل التحديث فوراً عند تحميل الصفحة
updateCountdown();
