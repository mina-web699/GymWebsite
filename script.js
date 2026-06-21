// 1. Scroll to Top
const mybutton = document.getElementById("scrollTopBtn");
if (mybutton) {
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            mybutton.style.display = "block";
        } else {
            mybutton.style.display = "none";
        }
    };
    mybutton.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// 2. Modals Logic (Register & Calc)
const registerModal = document.getElementById('registerModal');
const calcModal = document.getElementById('calcModal');
const openFormBtn = document.getElementById('openFormBtn');
const openCalcBtn = document.getElementById('openCalcBtn');
const openFormTriggers = document.querySelectorAll('.open-form-trigger');

if (openFormBtn && registerModal) {
    openFormBtn.addEventListener('click', () => registerModal.classList.add('active'));
}

if (openCalcBtn && calcModal) {
    openCalcBtn.addEventListener('click', (e) => {
        e.preventDefault();
        calcModal.classList.add('active');
    });
}

openFormTriggers.forEach(btn => {
    if (registerModal) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            registerModal.classList.add('active');
        });
    }
});

document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        if (registerModal) registerModal.classList.remove('active');
        if (calcModal) calcModal.classList.remove('active');
    });
});

window.addEventListener('click', (e) => {
    if (registerModal && e.target === registerModal) registerModal.classList.remove('active');
    if (calcModal && e.target === calcModal) calcModal.classList.remove('active');
});

// 3. FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        faqQuestions.forEach(q => {
            if (q !== question) {
                q.classList.remove('active');
                if(q.nextElementSibling) q.nextElementSibling.style.maxHeight = null;
            }
        });
        question.classList.toggle('active');
        const answer = question.nextElementSibling;
        if (answer) {
            if (question.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }
        }
    });
});

// 4. Scroll Animations
const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-element');
            observer.unobserve(entry.target); 
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

document.querySelectorAll('.hidden-element').forEach(el => scrollObserver.observe(el));

// 5. Calorie Calculator
window.calculateEverything = function() {
    const weight = parseFloat(document.getElementById('calc-weight')?.value);
    const height = parseFloat(document.getElementById('calc-height')?.value);
    const age = parseFloat(document.getElementById('calc-age')?.value);
    const goal = parseFloat(document.getElementById('calc-goal')?.value);
    const resultContainer = document.getElementById('calories-result');

    if (!resultContainer) return;

    if (!weight || !height || !age || isNaN(goal)) {
        resultContainer.innerHTML = `<p style="color: #ff4d4d; text-align: center;">❌ أدخل بيانات صحيحة!</p>`;
        resultContainer.style.display = 'block';
        return;
    }

    let bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    let finalCalories = Math.round(bmr * goal);
    let protein = Math.round(weight * 2);
    let fat = Math.round((finalCalories * 0.25) / 9);
    let carbs = Math.round((finalCalories - (protein * 4 + fat * 9)) / 4);

    resultContainer.innerHTML = `
        <h3 style="color: #fff; margin-top:10px;">الاحتياج: <span style="color: #00f0ff;">${finalCalories} سعرة</span></h3>
        <div class="macros-wrapper">
            <div class="macro-card protein-card"><span style="color:#ff0055">بروتين</span><br><strong>${protein}g</strong></div>
            <div class="macro-card carbs-card"><span style="color:#00f0ff">كارب</span><br><strong>${carbs < 0 ? 0 : carbs}g</strong></div>
            <div class="macro-card fats-card"><span style="color:#ffcc00">دهون</span><br><strong>${fat}g</strong></div>
        </div>
    `;
    resultContainer.style.display = 'block';
};

// 6. Form Validation & Submit
const gymForm = document.getElementById('gymForm');
const nameInput = document.getElementById('userName');
const phoneInput = document.getElementById('userPhone');
const phoneRegex = /^01[0125][0-9]{8}$/; 

if (nameInput) {
    nameInput.addEventListener('input', () => {
        const errorEl = document.getElementById('nameError');
        if (nameInput.value.trim() === "") {
            nameInput.classList.add('invalid'); nameInput.classList.remove('valid');
            if (errorEl) errorEl.textContent = "مطلوب";
        } else {
            nameInput.classList.add('valid'); nameInput.classList.remove('invalid');
            if (errorEl) errorEl.textContent = "";
        }
    });
}

if (phoneInput) {
    phoneInput.addEventListener('input', () => {
        const errorEl = document.getElementById('phoneError');
        if (!phoneRegex.test(phoneInput.value.trim())) {
            phoneInput.classList.add('invalid'); phoneInput.classList.remove('valid');
            if (errorEl) errorEl.textContent = "رقم غير صحيح";
        } else {
            phoneInput.classList.add('valid'); phoneInput.classList.remove('invalid');
            if (errorEl) errorEl.textContent = "";
        }
    });
}

if (gymForm) {
    gymForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const msgBox = document.getElementById('messageBox');
        const submitBtn = document.getElementById('submitBtn');
        const btnText = document.getElementById('btnText');
        const btnSpinner = document.getElementById('btnSpinner');
        
        if (!nameInput || !phoneInput || nameInput.value.trim() === "" || !phoneRegex.test(phoneInput.value.trim())) {
            if (msgBox) { msgBox.innerHTML = "❌ راجع البيانات."; msgBox.style.color = "#ff4d4d"; }
            return;
        }

        if (btnText) btnText.textContent = "جاري التأكيد...";
        if (btnSpinner) btnSpinner.style.display = "block";
        if (submitBtn) submitBtn.disabled = true;
        
        const formData = new FormData();
        formData.append('Name', nameInput.value.trim());
        formData.append('Phone', phoneInput.value.trim());

        fetch('https://formspree.io/f/xeewleya', {
            method: 'POST', body: formData, headers: { 'Accept': 'application/json' }
        }).then(res => {
            if (res.ok) {
                if (msgBox) { msgBox.innerHTML = "🔥 تم الحجز بنجاح!"; msgBox.style.color = "#2ecc71"; }
                gymForm.reset();
                if (nameInput) nameInput.classList.remove('valid');
                if (phoneInput) phoneInput.classList.remove('valid');
                setTimeout(() => { if (registerModal) registerModal.classList.remove('active'); }, 3000);
            } else {
                if (msgBox) { msgBox.innerHTML = "❌ خطأ في النظام."; msgBox.style.color = "#ff4d4d"; }
            }
        }).catch(() => {
            if (msgBox) { msgBox.innerHTML = "❌ حدث خطأ في الاتصال."; msgBox.style.color = "#ff4d4d"; }
        }).finally(() => {
            if (btnText) btnText.textContent = "تأكيد الانضمام";
            if (btnSpinner) btnSpinner.style.display = "none";
            if (submitBtn) submitBtn.disabled = false;
        });
    });
}