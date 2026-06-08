import { NextResponse } from "next/server";
import { Resend } from "resend";
import ContactEmail from "../../emails/ContactEmail";

const resend = new Resend(process.env.RESEND_API_KEY);

// 送信先・送信元メールアドレスを環境変数で管理
const TO_EMAIL = process.env.CONTACT_TO_EMAIL!;   // 受取先（あなたのアドレス）
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL!; // 送信元（Resendで認証済みドメイン）

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // バリデーション
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "必須項目が不足しています。" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "メールアドレスの形式が正しくありません。" },
        { status: 400 }
      );
    }

    // Resend で送信
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,         // 返信先を問い合わせ者のアドレスに
      subject: `【お問い合わせ】${name} 様より`,
      react: ContactEmail({ name, email, message }),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "送信に失敗しました。" }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json(
      { error: "サーバーエラーが発生しました。" },
      { status: 500 }
    );
  }
}