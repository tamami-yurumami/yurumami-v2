"use client";

import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async () => {
    if (!name || !email || !message) {
      setErrorMsg("すべての項目を入力してください。");
      return;
    }
    setErrorMsg("");
    setFormState("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error();
      setFormState("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setFormState("error");
      setErrorMsg("送信に失敗しました。時間をおいて再度お試しください。");
    }
  };

  const inputStyle = "w-full bg-white rounded-xl px-4 py-3 outline-none text-font-primary text-lg";

  return (
    <div className="flex flex-col lg:flex-row-reverse lg:h-screen lg:overflow-hidden">
<div className="w-full lg:w-1/2 bg-white flex flex-col justify-center text-center px-12 py-20">
        <h1
          className="text-7xl lg:text-9xl font-bold leading-none mb-10"
          style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}
        >
          Contact
        </h1>
        <p className="text-2xl leading-relaxed mb-6 text-center">
          現状の小さな悩みやお困りごと、
          <br />
          がんばってやってること、
          <br />
          その中からつなげる点を一緒に探します。
          <br />
          まずはお話してみてください。
        </p>
        <p className="text-sm font-bold tracking-widest text-center mb-10">
          30分 / オンライン可 / まずは無料で
        </p>
        <img
          src="/images/contact-img.webp"
          alt="contact illustration"
          className="block mx-auto w-80 h-auto"
        />
      </div>

      <div
        className="w-full lg:w-1/2 flex flex-col justify-center px-12 py-20"
        style={{ backgroundColor: "var(--color-orange)" }}
      >
        <div className="max-w-[600px] mx-auto w-full">
        {formState === "success" ? (
          <div className="text-center py-16">
            <p className="text-4xl font-bold text-white mb-4">Thank you!</p>
            <p className="text-white opacity-80">
              お問い合わせを受け付けました。
              <br />
              数日以内にご連絡いたします。
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-white font-bold tracking-wider">お名前</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputStyle}
                placeholder="山田 太郎"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-white font-bold tracking-wider">メールアドレス</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputStyle}
                placeholder="example@email.com"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-white font-bold tracking-wider">お問合わせ内容</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                className={`${inputStyle} resize-none`}
                placeholder="お気軽にどうぞ。"
              />
            </div>
            {errorMsg && <p className="text-white opacity-80">{errorMsg}</p>}
            <div className="flex justify-center pt-2">
              <button
                onClick={handleSubmit}
                disabled={formState === "loading"}
                className="bg-font-primary text-white font-bold tracking-widest px-14 py-4 rounded-sm transition-all duration-200 hover:opacity-80 disabled:opacity-40"
                style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}
              >
                {formState === "loading" ? "Sending..." : "Send"}
              </button>
            </div>
          </div>
        )}
      </div></div>

      

    </div>
  );
}