"use client";
import { useState } from "react";

export default function AdvPage() {
  const [step, setStep] = useState(1);

  const steps = [
    "بيانات المعلن",
    "تفاصيل الإعلان",
    "الدفع",
    "التأكيد",
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50">
      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-l from-orange-500 to-orange-600 text-white py-12 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="w-14 h-14 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center">
            📣
          </div>
          <h1 className="text-3xl font-bold mb-2">
            قدّم إعلانك على بوابة المحافظة
          </h1>
          <p className="text-orange-100">
            اعرض نشاطك التجاري لملايين الزوار على البوابة الرسمية
          </p>
        </div>
      </section>

      {/* ================= STEPS ================= */}
      <div className="max-w-5xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex justify-between">
          {steps.map((label, i) => {
            const s = i + 1;
            const active = step >= s;
            return (
              <div key={s} className="flex-1 flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold
                    ${
                      active
                        ? "bg-orange-500 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {s}
                  </div>
                  <span
                    className={`text-xs mt-2 ${
                      active ? "text-orange-600" : "text-gray-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {s !== steps.length && (
                  <div
                    className={`flex-1 h-1 mx-2 rounded ${
                      step > s ? "bg-orange-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-5xl mx-auto px-4 py-10">
        {step === 1 && <AdvertiserStep onNext={() => setStep(2)} />}
        {step === 2 && (
          <AdDetailsStep
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <PaymentStep
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
          />
        )}
        {step === 4 && <ConfirmStep />}
      </div>
    </div>
  );
}

/* ================= STEP 1 ================= */
function AdvertiserStep({ onNext }: { onNext: () => void }) {
  return (
    <Card title="بيانات المعلن">
      <div className="grid md:grid-cols-2 gap-4">
        <Input label="الاسم الكامل *" placeholder="أدخل اسمك الكامل" />
        <Input label="رقم الهاتف *" placeholder="01xxxxxxxxx" />
        <Input label="اسم الشركة / النشاط التجاري *" />
        <Input label="البريد الإلكتروني" placeholder="example@email.com" />
      </div>

      <Footer>
        <Button primary onClick={onNext}>
          التالي
        </Button>
      </Footer>
    </Card>
  );
}

/* ================= STEP 2 ================= */
function AdDetailsStep({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <Card title="تفاصيل الإعلان">
      <Input label="عنوان الإعلان *" placeholder="عنوان جذاب لإعلانك" />

      <Textarea label="وصف الإعلان *" placeholder="اكتب وصفاً تفصيلياً..." />

      {/* Upload */}
      <div>
        <label className="block text-sm font-medium mb-2">
          الصورة / اللوجو
        </label>
        <div className="border-2 border-dashed rounded-xl p-6 text-center text-gray-500">
          📷 اضغط لرفع صورة (PNG, JPG - 5MB)
        </div>
      </div>

      {/* Duration */}
      <div>
        <label className="block text-sm font-medium mb-3">
          مدة الإعلان *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            ["أسبوع", "500 جنيه"],
            ["شهر", "1500 جنيه"],
            ["3 أشهر", "4000 جنيه"],
            ["6 أشهر", "7000 جنيه"],
            ["سنة", "12000 جنيه"],
          ].map(([t, p]) => (
            <div
              key={t}
              className="border rounded-xl p-4 text-center hover:border-orange-500 cursor-pointer"
            >
              <p className="font-medium">{t}</p>
              <p className="text-xs text-gray-500">{p}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Placement */}
      <div>
        <label className="block text-sm font-medium mb-3">
          مكان ظهور الإعلان *
        </label>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            "البانر الرئيسي",
            "صفحة الخدمات",
            "قسم الخريطة",
            "الشريط الجانبي",
            "أسفل الصفحة",
          ].map((p) => (
            <div
              key={p}
              className="border rounded-xl p-4 hover:border-orange-500 cursor-pointer"
            >
              {p}
            </div>
          ))}
        </div>
      </div>

      <Footer>
        <Button onClick={onBack}>السابق</Button>
        <Button primary onClick={onNext}>
          التالي
        </Button>
      </Footer>
    </Card>
  );
}

/* ================= STEP 3 ================= */
function PaymentStep({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <Card title="الدفع">
      <div className="space-y-3">
        <Radio label="بطاقة بنكية" />
        <Radio label="فوري" />
        <Radio label="تحويل بنكي" />
      </div>

      <Footer>
        <Button onClick={onBack}>السابق</Button>
        <Button primary onClick={onNext}>
          تأكيد الدفع
        </Button>
      </Footer>
    </Card>
  );
}

/* ================= STEP 4 ================= */
function ConfirmStep() {
  return (
    <Card>
      <div className="text-center space-y-4 py-6">
        <h2 className="text-xl font-bold text-green-600">
          ✅ تم إرسال الإعلان بنجاح
        </h2>
        <p className="text-gray-600">
          سيتم مراجعته من قبل الإدارة قبل النشر
        </p>
      </div>
    </Card>
  );
}

/* ================= UI COMPONENTS ================= */
function Card({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
      {title && <h2 className="font-bold text-lg">{title}</h2>}
      {children}
    </div>
  );
}

function Footer({ children }: { children: React.ReactNode }) {
  return <div className="flex justify-between pt-4">{children}</div>;
}

function Input({
  label,
  placeholder,
}: {
  label: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        placeholder={placeholder}
        className="w-full h-10 px-3 border rounded-md focus:ring-1 focus:ring-orange-500"
      />
    </div>
  );
}

function Textarea({
  label,
  placeholder,
}: {
  label: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <textarea
        placeholder={placeholder}
        rows={4}
        className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-orange-500"
      />
    </div>
  );
}

function Button({
  children,
  primary,
  onClick,
}: {
  children: React.ReactNode;
  primary?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-md ${
        primary
          ? "bg-orange-500 text-white hover:bg-orange-600"
          : "border"
      }`}
    >
      {children}
    </button>
  );
}

function Radio({ label }: { label: string }) {
  return (
    <label className="flex items-center gap-2">
      <input type="radio" name="pay" />
      {label}
    </label>
  );
}
