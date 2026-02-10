// زر تغيير نص المنتج
function changeProduct() {
    const product = document.getElementById("product-name");
    const products = [
        "لابتوب Dell XPS 13",
        "هاتف iPhone 14",
        "سماعات Bose QC35",
        "تابلت Samsung Galaxy Tab",
        "كاميرا Canon EOS R"
    ];
    let current = product.textContent;
    let next = products[(products.indexOf(current)+1) % products.length];
    product.textContent = next;
}

// تبديل بين إنشاء حساب وتسجيل الدخول
function toggleForms() {
    const signupBox = document.getElementById("signup-box");
    const loginBox = document.getElementById("login-box");
    if(signupBox.style.display === "none") {
        signupBox.style.display = "block";
        loginBox.style.display = "none";
    } else {
        signupBox.style.display = "none";
        loginBox.style.display = "block";
    }
}

// تخزين المستخدم مؤقتًا
let users = [];

// إنشاء حساب
const signupForm = document.getElementById("signupForm");
signupForm.addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();
    const message = document.getElementById("signupMessage");

    if(name === "" || email === "" || password === ""){
        message.style.color = "red";
        message.textContent = "يرجى ملء جميع الحقول!";
    } else {
        users.push({name, email, password});
        message.style.color = "green";
        message.textContent = "تم إنشاء الحساب بنجاح!";
        signupForm.reset();
    }
});

// تسجيل الدخول
const loginForm = document.getElementById("loginForm");
loginForm.addEventListener("submit", function(e){
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const message = document.getElementById("loginMessage");

    const user = users.find(u => u.email === email && u.password === password);
    if(user){
        message.style.color = "green";
        message.textContent = `مرحبًا ${user.name}, تم تسجيل الدخول بنجاح!`;
        loginForm.reset();
    } else {
        message.style.color = "red";
        message.textContent = "البريد الإلكتروني أو كلمة المرور غير صحيحة!";
    }
});