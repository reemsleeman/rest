
window.toggleDetails = function(id) {
    var element = document.getElementById(id);
    if (element) {
        if (element.style.display === "none" || element.style.display === "") {
            element.style.display = "block";
        } else {
            element.style.display = "none";
        }
    }
};
window.showSelectedMeals = function() {
    var selected = [];
    var checkboxes = document.querySelectorAll('.mealCheck:checked');
    
    checkboxes.forEach(function(item) {
        selected.push(item.value);
    });

    if (selected.length > 0) {
        document.getElementById("formContainer").classList.remove("hidden");
        document.getElementById("formContainer").scrollIntoView({behavior:""})
        alert("طلباتك هي: " + selected.join(" - "));
    } else {
        alert("الرجاء اختيار وجبة أولاً");
    }
};$('#orderForm').on('submit', function (e) {
    e.preventDefault();

    var name = $('#fullName').val().trim();
    var date = $('#orderDate').val().trim();
    var phone = $('#mobile').val().trim();
    var bank = $('#bankAccount').val().trim();
    var selected = $('input[name="mealSelect[]"]:checked');
    if (!bank) return alert(' الرجاء إدخال رقم الحساب المصرفي');
    if (name && !/^[A-Za-z]+ [A-Za-z]+$/.test(name)) return alert(' الاسم الكامل يجب أن يكون بالإنجليزية مع فراغ واحد فقط بين الاسم والكنية');
    if (phone && !/^(09[3-6|8-9]\d{7})$/.test(phone)) return alert(' رقم الموبايل يجب أن يكون رقماً سورياً صالحاً (MTN أو Syriatel)');
    if (bank && !/^0\d{5}$/.test(bank)) return alert(' رقم الحساب المصرفي يجب أن يكون 6 خانات ويبدأ بصفر');
    var d = new Date(date);
    var fDate = String(d.getDate()).padStart(2, '0') + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + d.getFullYear();
    var total = 0, items = '';
    selected.each(function () {
        total += parseInt($(this).data('price'));
        items += '• ' + this.value + ' ل.س\n';
    });
    var tax = total * 0.1;
    alert(
        'تم استلام طلبكم ينجاح شكراً لثقتكم بنا .\n' + '---\n' +
        ' الوجبة المختارة:\n' + items + '---\n' +
        ' مجموع السعر: ' + total.toLocaleString() + ' ل.س\n' +
        ' المبلغ الصافي للدفع: ' + (total - tax).toLocaleString() + ' ل.س\n' + '---\n' +
        ' اسم العميل: ' + name + '\n' + '---\n'
    );
    this.reset();
    $('#formContainer').addClass('hidden');
    $('input[name="mealSelect[]"]').prop('checked', false);
    $('.detail-check').prop('checked', false).trigger('change');
});;

