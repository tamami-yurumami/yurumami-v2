import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Hr,
  Preview,
} from "@react-email/components";

type ContactEmailProps = {
  name: string;
  email: string;
  message: string;
};

export default function ContactEmail({
  name,
  email,
  message,
}: ContactEmailProps) {
  return (
    <Html lang="ja">
      <Head />
      <Preview>【お問い合わせ】{name} 様より</Preview>
      <Body style={body}>
        <Container style={container}>

          {/* ヘッダー */}
          <Section style={header}>
            <Text style={headerText}>yurumami.com</Text>
          </Section>

          {/* 本文 */}
          <Section style={content}>
            <Text style={heading}>新しいお問い合わせ</Text>
            <Hr style={divider} />

            <Text style={label}>お名前</Text>
            <Text style={value}>{name}</Text>

            <Text style={label}>メールアドレス</Text>
            <Text style={value}>{email}</Text>

            <Text style={label}>お問い合わせ内容</Text>
            <Text style={messageStyle}>{message}</Text>

            <Hr style={divider} />
            <Text style={footer}>
              このメールは yurumami.com のお問い合わせフォームより送信されました。
            </Text>
          </Section>

        </Container>
      </Body>
    </Html>
  );
}

// ── スタイル ────────────────────────────────────────────────

const body: React.CSSProperties = {
  backgroundColor: "#f4f4f4",
  fontFamily: "'Helvetica Neue', Arial, sans-serif",
  margin: 0,
  padding: "40px 0",
};

const container: React.CSSProperties = {
  backgroundColor: "#ffffff",
  maxWidth: "560px",
  margin: "0 auto",
  borderRadius: "4px",
  overflow: "hidden",
};

const header: React.CSSProperties = {
  backgroundColor: "#414141",
  padding: "24px 40px",
};

const headerText: React.CSSProperties = {
  color: "#ffffff",
  fontSize: "14px",
  fontWeight: "bold",
  letterSpacing: "0.1em",
  margin: 0,
};

const content: React.CSSProperties = {
  padding: "32px 40px",
};

const heading: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: "bold",
  color: "#1a1a1a",
  margin: "0 0 16px",
};

const divider: React.CSSProperties = {
  borderColor: "#e5e5e5",
  margin: "20px 0",
};

const label: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: "bold",
  letterSpacing: "0.1em",
  color: "#888888",
  textTransform: "uppercase",
  margin: "16px 0 4px",
};

const value: React.CSSProperties = {
  fontSize: "15px",
  color: "#1a1a1a",
  margin: "0 0 8px",
};

const messageStyle: React.CSSProperties = {
  fontSize: "15px",
  color: "#1a1a1a",
  lineHeight: "1.7",
  whiteSpace: "pre-wrap",
  margin: "0 0 8px",
};

const footer: React.CSSProperties = {
  fontSize: "12px",
  color: "#aaaaaa",
  lineHeight: "1.6",
  margin: 0,
};