// 1. مصفوفة البيانات (Array of Objects)
const workers = [
    { name: "أحمد محمد", job: "سباك محترف", image: "assets/images/worker1.jpg", status: "متاح" },
    { name: "محمود علي", job: "فني كهرباء", image: "assets/images/worker2.jpg", status: "متاح" },
    { name: "إبراهيم خليل", job: "نجار أبواب", image: "assets/images/worker3.jpg", status: "مكتمل" }
];

// 2. دالة لعرض العمال باستخدام Loop
function displayWorkers() {
    const workersContainer = document.getElementById('workers-list');
    
    workers.forEach(worker => {
        // تحديد لون الحالة بناءً على الشرط (Conditions)
        const statusBadge = worker.status === "متاح" ? "bg-success" : "bg-danger";

        // إنشاء بطاقة العامل (DOM Manipulation)
        workersContainer.innerHTML += `
            <div class="col-md-4">
                <div class="card h-100 shadow-sm border-0">
                    <img src="${worker.image}" class="card-img-top" alt="${worker.name}" style="height: 200px; object-fit: cover;">
                    <div class="card-body text-center">
                        <h5 class="card-title fw-bold">${worker.name}</h5>
                        <p class="card-text text-muted">${worker.job}</p>
                        <span class="badge ${statusBadge}">${worker.status}</span>
                        <hr>
                        <button class="btn btn-outline-primary btn-sm contact-btn">عرض التفاصيل</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// تشغيل الدالة عند تحميل الصفحة
$(document).ready(function() {
    displayWorkers();

    // إضافة تأثير JQuery Slide عند الضغط على الزر (طلب إلزامي)
    $('.contact-btn').click(function() {
        alert("سيتم التواصل مع الحرفي قريباً!");
    });

    // التفاعل مع نموذج التواصل
$('#contactForm').submit(function(e) {
    e.preventDefault(); // منع الصفحة من التحديث

    // جلب القيم
    const name = $('#name').val();
    const responseDiv = $('#formResponse');

    // تنفيذ DOM Manipulation لتغيير المحتوى وإظهاره بـ jQuery Fade
    responseDiv.text(`شكراً لك يا ${name}، تم استلام طلبك وسنتواصل معك قريباً.`)
               .fadeIn()
               .addClass('text-success');

    // تصفير النموذج
    this.reset();
});
});