// عناصر الفورم
const form = document.getElementById("form");

const name1 = document.getElementById("name1");
const phone1 = document.getElementById("phone1");
const name2 = document.getElementById("name2");
const phone2 = document.getElementById("phone2");

const agree = document.getElementById("agree");
const btn = document.getElementById("submitBtn");
const popup = document.getElementById("popup");

// 🔗 ضع رابط Google Apps Script هنا
const scriptURL =
  "https://script.google.com/macros/s/AKfycbyrfdbwuNMhz1JFtzWQ3e47qjG5ka65p8TIT2yCugjZkErpO9a_x5UhOuSNoQiV8HL5Ow/exec";

// تحقق من رقم الهاتف
function validatePhone(phone) {
  const regex = /^07\d{9}$/;
  return regex.test(phone);
}

// التحقق من الفورم
function checkForm() {
  let valid = true;

  // الأسماء
  [name1, name2].forEach((input) => {
    if (input.value.trim() === "") {
      input.classList.add("error");
      valid = false;
    } else {
      input.classList.remove("error");
    }
  });

  // الهواتف
  [phone1, phone2].forEach((input) => {
    if (!validatePhone(input.value)) {
      input.classList.add("error");
      valid = false;
    } else {
      input.classList.remove("error");
    }
  });

  // checkbox
  if (!agree.checked) valid = false;

  // تفعيل الزر
  if (valid) {
    btn.disabled = false;
    btn.classList.add("active");
  } else {
    btn.disabled = true;
    btn.classList.remove("active");
  }
}

// مراقبة التغييرات
[name1, phone1, name2, phone2, agree].forEach((el) => {
  el.addEventListener("input", checkForm);
  el.addEventListener("change", checkForm);
});

// عند الإرسال
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = {
    name1: name1.value,
    phone1: phone1.value,
    name2: name2.value,
    phone2: phone2.value,
  };

  try {
    await fetch(scriptURL, {
      method: "POST",
      mode: "no-cors", // 🔥 مهم
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    // عرض البوب أب
    popup.style.display = "flex";

    setTimeout(() => {
      popup.style.display = "none";
      form.reset();
      checkForm();
    }, 2000);
  } catch (error) {
    alert("Something went wrong!");
    console.error(error);
  }
});
