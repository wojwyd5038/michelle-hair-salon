import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { X } from "lucide-react";

const SERVICES_KEYS = ["s1t", "s2t", "s3t", "s4t"];
const BACKEND = process.env.REACT_APP_BACKEND_URL;

export default function BookingDialog({ open, onClose, defaultService }) {
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: defaultService || "", preferred_date: "", preferred_time: "", message: "" });

  React.useEffect(() => {
    if (open && defaultService) setForm((f) => ({ ...f, service: defaultService }));
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open, defaultService]);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service) {
      toast.error(t("form.error"));
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${BACKEND}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, language: i18n.language }),
      });
      if (!res.ok) throw new Error("fail");
      toast.success(t("form.success"));
      setForm({ name: "", phone: "", email: "", service: "", preferred_date: "", preferred_time: "", message: "" });
      onClose();
    } catch {
      toast.error(t("form.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm fade-up" onClick={onClose} data-testid="booking-dialog">
      <div className="bg-[#F8F5F2] w-full max-w-2xl max-h-[92vh] overflow-y-auto relative no-scrollbar" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-5 right-5 text-[#2A2A2A] hover:text-[#B67C52] transition-colors z-10" data-testid="booking-close-btn" aria-label="Close">
          <X size={24} />
        </button>
        <div className="px-8 md:px-14 py-12">
          <span className="eyebrow">Michelle Hair Salon</span>
          <h2 className="text-3xl md:text-4xl mt-3 mb-2">{t("form.title")}</h2>
          <p className="text-sm text-[#666] mb-8">{t("form.subtitle")}</p>
          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="label-mhs">{t("form.name")} *</label>
              <input className="field-mhs" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} data-testid="booking-name-input" />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="label-mhs">{t("form.phone")} *</label>
                <input className="field-mhs" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} data-testid="booking-phone-input" />
              </div>
              <div>
                <label className="label-mhs">{t("form.email")}</label>
                <input type="email" className="field-mhs" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} data-testid="booking-email-input" />
              </div>
            </div>
            <div>
              <label className="label-mhs">{t("form.service")} *</label>
              <select required className="field-mhs" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} data-testid="booking-service-select">
                <option value="">{t("form.choose")}</option>
                {SERVICES_KEYS.map((k) => <option key={k} value={t(`services.${k}`)}>{t(`services.${k}`)}</option>)}
              </select>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="label-mhs">{t("form.date")}</label>
                <input type="date" className="field-mhs" value={form.preferred_date} onChange={(e) => setForm({ ...form, preferred_date: e.target.value })} data-testid="booking-date-input" />
              </div>
              <div>
                <label className="label-mhs">{t("form.time")}</label>
                <input type="time" className="field-mhs" value={form.preferred_time} onChange={(e) => setForm({ ...form, preferred_time: e.target.value })} data-testid="booking-time-input" />
              </div>
            </div>
            <div>
              <label className="label-mhs">{t("form.message")}</label>
              <textarea className="field-mhs" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} data-testid="booking-message-input" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center mt-4 disabled:opacity-60" data-testid="booking-submit-btn">
              {loading ? t("form.sending") : t("form.submit")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
