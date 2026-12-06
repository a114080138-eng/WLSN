/* ==========================================================================
   WLSN Luxury Brand Website — Shared Vanilla JavaScript
   ========================================================================== */

(function () {
  "use strict";

  function initMobileNavigation() {
    var toggleButton = document.querySelector("[data-nav-toggle]");
    var navMenu = document.querySelector("[data-site-nav]");

    if (!toggleButton || !navMenu) {
      return;
    }

    var navLinks = navMenu.querySelectorAll("a");

    function setMenuOpen(isOpen) {
      navMenu.classList.toggle("is-open", isOpen);
      toggleButton.setAttribute("aria-expanded", String(isOpen));
      toggleButton.setAttribute(
        "aria-label",
        isOpen ? "關閉主選單" : "開啟主選單"
      );
    }

    toggleButton.addEventListener("click", function () {
      var currentlyOpen = toggleButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (navMenu.classList.contains("is-open")) {
          setMenuOpen(false);
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        toggleButton.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!navMenu.classList.contains("is-open")) {
        return;
      }
      if (!navMenu.contains(event.target) && !toggleButton.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  function initInquiryForm() {
    var form = document.querySelector("[data-inquiry-form]");
    if (!form) {
      return;
    }

    var statusBanner = form.querySelector("[data-form-status]");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function getErrorElement(field) {
      var fieldWrapper = field.closest(".form-field");
      if (!fieldWrapper) {
        return null;
      }
      return fieldWrapper.querySelector("[data-field-error]");
    }

    function setFieldError(field, message) {
      var errorEl = getErrorElement(field);
      if (message) {
        field.setAttribute("aria-invalid", "true");
        if (errorEl) {
          errorEl.textContent = message;
        }
      } else {
        field.removeAttribute("aria-invalid");
        if (errorEl) {
          errorEl.textContent = "";
        }
      }
    }

    function validateField(field) {
      var name = field.getAttribute("name");
      var value = field.type === "checkbox" ? field.checked : field.value.trim();

      if (name === "name") {
        if (!value) {
          setFieldError(field, "請填寫您的姓名或稱呼。");
          return false;
        }
      } else if (name === "email") {
        if (!value) {
          setFieldError(field, "請填寫聯絡用電子郵件。");
          return false;
        }
        if (!emailPattern.test(value)) {
          setFieldError(field, "請輸入正確的電子郵件格式。");
          return false;
        }
      } else if (name === "subject") {
        if (!value) {
          setFieldError(field, "請選擇詢問主題。");
          return false;
        }
      } else if (name === "message") {
        if (!value) {
          setFieldError(field, "請輸入您的詢問內容。");
          return false;
        }
      } else if (name === "consent") {
        if (!value) {
          setFieldError(field, "請勾選同意個人資料使用說明後再提交。");
          return false;
        }
      }

      setFieldError(field, "");
      return true;
    }

    var fields = form.querySelectorAll("input, select, textarea");
    fields.forEach(function (field) {
      var eventName = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input";
      field.addEventListener(eventName, function () {
        if (field.getAttribute("aria-invalid") === "true") {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalid = null;
      var isAllValid = true;

      fields.forEach(function (field) {
        var valid = validateField(field);
        if (!valid) {
          isAllValid = false;
          if (!firstInvalid) {
            firstInvalid = field;
          }
        }
      });

      if (!statusBanner) {
        return;
      }

      if (!isAllValid) {
        statusBanner.hidden = false;
        statusBanner.classList.add("form-status--error");
        statusBanner.textContent = "請先檢查並補齊標示為必填的欄位。";
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      statusBanner.hidden = false;
      statusBanner.classList.remove("form-status--error");
      statusBanner.textContent =
        "表單欄位格式已通過前端驗證。提醒：目前為展示表單，尚未連接正式收件系統，您的訊息不會被實際傳送。";
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNavigation();
    initInquiryForm();
  });
})();
