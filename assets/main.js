
document.addEventListener('DOMContentLoaded', () => {
    
    // --- (Dark Mode) ---
    const themeBtn = document.getElementById('theme-toggle');
    
    // التحقق من وجود تفضيل سابق مخزن في متصفح المستخدم 
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }

    themeBtn.addEventListener('click', () => {
        // تبديل الكلاس المسؤول عن الألوان الليلية
        document.body.classList.toggle('dark-mode');
        
        // حفظ خيار المستخدم ليبقى مفعلاً حتى بعد تحديث الصفحة
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });

    // --- (Scroll to Top) ---
    const backToTopBtn = document.getElementById('btn-back-to-top');

    // مراقبة حركة التمرير في الصفحة
    window.onscroll = () => {
        // إذا نزل المستخدم أكثر من 300 بكسل يظهر الزر، وإلا يختفي
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    };

    // عند الضغط على الزر، العودة للأعلى
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});

/* --- التحقق من نموذج الاتصال  */
const contactForm = document.getElementById('contactForm');
const alertContainer = document.getElementById('alert-container');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('userName').value.trim();
        const email = document.getElementById('userEmail').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // مسح أي تنبيهات سابقة
        alertContainer.innerHTML = '';

        //  التحقق من الحقول المطلوبة
        if (!name || !email || !message) {
            showAlert('Please fill in all required fields.', 'danger');
            return;
        }

        //  التحقق من صيغة البريد الإلكتروني 
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showAlert('Please enter a valid email address.', 'warning');
            return;
        }

        // 3. عرض رسالة نجاح في حال كانت البيانات صحيحة
        showAlert('Your message has been sent successfully! We will contact you soon.', 'success');
        contactForm.reset(); // إعادة تعيين الحقول
    });
}

// دالة عرض التنبيهات باستخدام Bootstrap Alerts
function showAlert(message, type) {
    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    alertContainer.innerHTML = alertHtml;
}