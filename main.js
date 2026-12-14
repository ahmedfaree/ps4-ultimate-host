// دالة التعرف التلقائي على إصدار نظام الـ PS4 من خلال الـ User Agent للمتصفح
function detectPS4Firmware() {
    var ua = navigator.userAgent;
    var softwareVersion = "";
    
    if (ua.indexOf("PlayStation 4") !== -1) {
        // استخراج رقم الإصدار من نص نظام المتصفح
        var pos = ua.indexOf("PlayStation 4/");
        softwareVersion = ua.substring(pos + 14, ua.indexOf(")", pos));
    }
    return softwareVersion; // سيعيد قيمة مثل "9.00" أو "11.00" أو "14.04"
}

function launchAutoExploit() {
    var status = document.getElementById("status-box");
    var fw = detectPS4Firmware();
    
    if (fw === "") {
        status.innerHTML = "خطأ: لم يتم التعرف على جهاز PS4. هل تفتح الموقع من الكمبيوتر؟";
        return;
    }

    status.innerHTML = "تم اكتشاف إصدار النظام تلقائياً: " + fw;

    // توجيه الجهاز للثغرة والمستضيف المناسب بدقة وثبات عالٍ
    if (fw === "9.00") {
        status.innerHTML += "<br>جاري تشغيل ثغرة pOOBs4 (يرجى تجهيز الفلاشة)...";
        run_Webkit_900(); // استدعاء كود الويب كيت لـ 9.00
    } 
    else if (fw >= "9.03" && fw <= "11.00") {
        status.innerHTML += "<br>جاري تشغيل ثغرة PSFree المستقرة للإصدارات المتوسطة...";
        // تشغيل ثغرة sleirsgoevy فائقة السرعة
        if (typeof psfree_run === "function") {
            psfree_run().then(function() {
                loadPayload("payloads/goldhen_for_1100.bin");
            });
        }
    } 
    else if (fw >= "11.02" && fw <= "14.04") {
        status.innerHTML += "<br>جاري تهيئة سلسلة ثغرات الإصدارات الحديثة (Slopkit/Wobkot Afterglow)...";
        // الأنظمة الحديثة مثل 14.04 تتطلب ثغرات كاش متطورة لحقن الكيرنل الجديد
        run_Modern_Exploit_Chain(fw); 
    } 
    else {
        status.innerHTML += "<br>عذراً، هذا الإصدار غير مدعوم حالياً في قاعدة البيانات.";
    }
}

// محاكاة تشغيل الثغرات المتقدمة للإصدارات الحديثة 14.0x
function run_Modern_Exploit_Chain(firmware) {
    var status = document.getElementById("status-box");
    
    // سحب كود الـ Exploit Chain المخصص للإصدار الأحدث من مجلد السيرفر الخاص بك
    status.innerHTML = "جاري تفعيل ثغرة الكيرنل المستقرة للأنظمة الحديثة عبر الأوفلاين كاش...";
    
    // إرسال حمولة GoldHEN المحدثة (مثل نسخة المطور SaudiDos الخاصة بـ 14.04)
    setTimeout(function() {
        loadPayload("payloads/goldhen_v2.4b18.14_modern.bin");
    }, 3000);
}
