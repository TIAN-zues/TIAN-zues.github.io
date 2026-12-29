// ============================================
// 大学生个人网站 - 共享脚本
// 功能：移动端导航开关、页脚年份、联系表单提交
// ============================================

(function () {
  "use strict";

  // 移动端导航开关
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".nav-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // 点击导航链接后自动收起菜单
    menu.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 页脚年份自动更新
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 联系表单：通过 FormSubmit 转发到邮箱
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");

  if (form && note) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      note.textContent = "正在发送……";

      var data = {};
      new FormData(form).forEach(function (value, key) {
        data[key] = value;
      });

      fetch("https://formsubmit.co/ajax/1780134237@qq.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      })
        .then(function (response) {
          return response.json();
        })
        .then(function (result) {
          if (String(result.success) !== "true") {
            throw new Error(result.message || "发送失败");
          }
          note.textContent = "留言已发送成功，我会尽快回复，谢谢！";
          form.reset();
        })
        .catch(function () {
          note.textContent = "发送未完成。若这是第一次使用，请先到 1780134237@qq.com 查收 FormSubmit 的激活邮件并点击确认，之后再提交即可送达。";
        });
    });
  }
})();
