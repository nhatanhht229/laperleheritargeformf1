import { useMemo, useState } from "react";
import "@fontsource/lora/vietnamese-500-italic.css";
import "@fontsource/lora/vietnamese-600.css";
import "@fontsource/lora/vietnamese-700.css";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-500.css";
import "@fontsource/be-vietnam-pro/vietnamese-600.css";

const initialForm = {
  agencyName: "",
  shortName: "",
  decisionMaker: "",
  phone: "",
  salesCount: "",
};

const requiredFields = ["agencyName", "decisionMaker", "phone", "salesCount"];

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbxkbaZfIWB0Roqj2mU_XfIFJw_XO7f4Douy0Dr20zJEP-o56lwKje9ynJku2f5jXZtqMw/exec";

function Field({
  index,
  label,
  name,
  value,
  onChange,
  required = false,
  type = "text",
  inputMode,
  placeholder,
  min,
  pattern,
}) {
  return (
    <div className="field">
      <label htmlFor={name}>
        <span className="field-number">{String(index).padStart(2, "0")}</span>
        <span>
          {label}
          {required && <span className="required"> *</span>}
        </span>
      </label>
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        type={type}
        inputMode={inputMode}
        placeholder={placeholder}
        min={min}
        pattern={pattern}
        autoComplete={name === "phone" ? "tel" : "off"}
      />
    </div>
  );
}

export function App() {
  const [form, setForm] = useState(initialForm);
  const [submittedName, setSubmittedName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const completed = useMemo(
    () =>
      requiredFields.filter((field) => String(form[field]).trim().length > 0)
        .length,
    [form],
  );

  const progress = (completed / requiredFields.length) * 100;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    const currentUrl = new URL(window.location.href);
    const payload = new URLSearchParams({
      agencyName: form.agencyName.trim(),
      shortName: form.shortName.trim(),
      decisionMaker: form.decisionMaker.trim(),
      phone: form.phone.trim(),
      salesCount: String(form.salesCount).trim(),
      source_url: window.location.href,
      referrer: document.referrer,
      utm_source: currentUrl.searchParams.get("utm_source") || "",
      utm_medium: currentUrl.searchParams.get("utm_medium") || "",
      utm_campaign: currentUrl.searchParams.get("utm_campaign") || "",
      utm_content: currentUrl.searchParams.get("utm_content") || "",
      utm_term: currentUrl.searchParams.get("utm_term") || "",
      fbclid: currentUrl.searchParams.get("fbclid") || "",
    });

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        body: payload,
        mode: "no-cors",
      });

      setSubmittedName(form.agencyName.trim());
      setForm(initialForm);
    } catch (error) {
      console.error("Không thể gửi thông tin đăng ký:", error);
      setSubmitError(
        "Chưa thể gửi thông tin. Quý Đại lý vui lòng kiểm tra kết nối và thử lại.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setSubmittedName("");
    setSubmitError("");
  };

  return (
    <main className="page-shell">
      <section className="visual-panel" aria-label="Key visual La Perle Héritage">
        <img
          className="visual-image"
          src="/thu-ngo.jpg"
          alt="Thư ngỏ La Perle Héritage"
        />
        <div className="visual-caption">
          <p>Đăng ký đối tác chiến lược</p>
          <span>F1 Agency · Nha Trang</span>
        </div>
      </section>

      <section className="form-panel">
        <div className="form-wrap">
          <header className="form-header">
            <p className="eyebrow">Thư mời hợp tác</p>
            <h1>
              Đăng ký đại lý F1
              <span>La Perle Héritage</span>
            </h1>
            <p className="intro">
              Vui lòng cung cấp thông tin để Ban Kinh doanh dự án xác nhận hồ
              sơ và kết nối cùng Quý Đại lý.
            </p>
          </header>

          {submittedName ? (
            <div className="success-card" role="status" aria-live="polite">
              <p className="eyebrow">Đã ghi nhận thông tin</p>
              <h2>Cảm ơn Quý Đại lý</h2>
              <p>
                Thông tin đăng ký của đại lý{" "}
                <strong>{submittedName}</strong> đã được gửi đến Ban Kinh doanh
                Chủ đầu tư. Chúng tôi sẽ liên hệ lại với Quý Đại lý để xác nhận.
              </p>
              <button className="secondary-button" type="button" onClick={resetForm}>
                Tạo đăng ký mới
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="progress-block" aria-label="Tiến độ hoàn thành">
                <div className="progress-copy">
                  <span>Hồ sơ đại lý</span>
                  <span>{completed}/{requiredFields.length} mục bắt buộc</span>
                </div>
                <div className="progress-track" aria-hidden="true">
                  <span style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div className="fields">
                <Field
                  index={1}
                  label="Tên đại lý / Tên pháp nhân doanh nghiệp"
                  name="agencyName"
                  value={form.agencyName}
                  onChange={handleChange}
                  required
                  placeholder="Nhập tên đầy đủ theo pháp nhân"
                />
                <Field
                  index={2}
                  label="Tên viết tắt thường gọi (nếu có)"
                  name="shortName"
                  value={form.shortName}
                  onChange={handleChange}
                  placeholder="Ví dụ: ABC Land"
                />
                <Field
                  index={3}
                  label="Họ tên người quyết định chốt F1 hoặc người được ủy quyền"
                  name="decisionMaker"
                  value={form.decisionMaker}
                  onChange={handleChange}
                  required
                  placeholder="Nhập họ và tên"
                />
                <Field
                  index={4}
                  label="Số điện thoại người quyết định / người được ủy quyền"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  type="tel"
                  inputMode="tel"
                  pattern="[0-9+\s().-]{8,20}"
                  placeholder="Ví dụ: 0901 234 567"
                />
                <Field
                  index={5}
                  label="Số lượng NVKD triển khai dự án La Perle"
                  name="salesCount"
                  value={form.salesCount}
                  onChange={handleChange}
                  required
                  type="number"
                  inputMode="numeric"
                  min="1"
                  placeholder="Nhập số lượng nhân sự"
                />
              </div>

              <div className="form-footer">
                <p>
                  <span>*</span> Biểu thị thông tin bắt buộc
                </p>
                <button
                  className="submit-button"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Đang gửi..." : "Gửi đăng ký"}
                </button>
              </div>
              {submitError && (
                <p className="submit-error" role="alert">
                  {submitError}
                </p>
              )}
            </form>
          )}

          <footer className="brand-note">
            <span>LaPerle Héritage</span>
            <p>Sống di sản · Nghỉ dưỡng tinh hoa</p>
          </footer>
        </div>
      </section>
    </main>
  );
}
