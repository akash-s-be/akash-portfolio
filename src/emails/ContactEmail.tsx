import * as React from "react";

interface ContactEmailProps {
  name: string;
  email: string;
  message: string;
  submittedAt: string;
}

export function ContactEmail({ name, email, message, submittedAt }: ContactEmailProps) {
  return (
    <html lang="en">
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <meta charSet="utf-8" />
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <style>{`
          :root {
            color-scheme: light dark;
            supported-color-schemes: light dark;
          }
          @media (prefers-color-scheme: dark) {
            .email-outer {
              background-color: #07101f !important;
              color: #eaf2ff !important;
            }
            .email-card {
              background: linear-gradient(145deg, #0d1a30, #111f39) !important;
              background-color: #0d1a30 !important;
              border-color: #243857 !important;
            }
            .email-header {
              border-bottom-color: #243857 !important;
              background: linear-gradient(120deg, rgba(14,165,233,0.18), rgba(99,102,241,0.14)) !important;
            }
            .email-kicker {
              color: #55d8ff !important;
            }
            .email-title {
              color: #ffffff !important;
            }
            .email-subtitle {
              color: #9fb0ca !important;
            }
            .email-label {
              color: #7c93b5 !important;
            }
            .email-value {
              color: #eaf2ff !important;
            }
            .email-link {
              color: #55d8ff !important;
            }
            .email-message-box {
              background-color: #091426 !important;
              border-color: #263b5c !important;
              color: #dce8f8 !important;
            }
            .email-footer {
              border-top-color: #243857 !important;
              color: #7c93b5 !important;
            }
          }
        `}</style>
      </head>
      <body style={{ margin: 0, padding: 0 }}>
        <div
          className="email-outer"
          style={{
            margin: 0,
            padding: "32px 16px",
            backgroundColor: "#eef4fb",
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
            color: "#0f172a",
          }}
        >
          <div
            className="email-card"
            style={{
              maxWidth: 640,
              margin: "0 auto",
              overflow: "hidden",
              border: "1px solid #d5e2f2",
              borderRadius: 24,
              backgroundColor: "#ffffff",
              boxShadow: "0 16px 40px -16px rgba(15, 23, 42, 0.14)",
            }}
          >
            <div
              className="email-header"
              style={{
                padding: "30px 34px",
                borderBottom: "1px solid #e2ecf7",
                background: "linear-gradient(120deg, rgba(14,165,233,0.10), rgba(99,102,241,0.08))",
              }}
            >
              <div
                className="email-kicker"
                style={{
                  marginBottom: 12,
                  color: "#0284c7",
                  fontFamily: "monospace",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                Portfolio Inquiry
              </div>
              <h1
                className="email-title"
                style={{
                  margin: 0,
                  color: "#0f172a",
                  fontSize: 26,
                  lineHeight: 1.25,
                }}
              >
                New message from {name}
              </h1>
              <p
                className="email-subtitle"
                style={{
                  margin: "8px 0 0",
                  color: "#475569",
                  fontSize: 14,
                }}
              >
                Submitted through the Akash S portfolio contact form.
              </p>
            </div>

            <div style={{ padding: "28px 34px" }}>
              <table
                role="presentation"
                style={{ width: "100%", marginBottom: 22, borderCollapse: "collapse" }}
              >
                <tbody>
                  <tr>
                    <td className="email-label" style={labelStyle}>
                      Name
                    </td>
                    <td className="email-value" style={valueStyle}>
                      {name}
                    </td>
                  </tr>
                  <tr>
                    <td className="email-label" style={labelStyle}>
                      Email
                    </td>
                    <td className="email-value" style={valueStyle}>
                      <a
                        className="email-link"
                        href={`mailto:${email}`}
                        style={{ color: "#0284c7", textDecoration: "none", fontWeight: 600 }}
                      >
                        {email}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="email-label" style={labelStyle}>
                      Received
                    </td>
                    <td className="email-value" style={valueStyle}>
                      {submittedAt}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div
                className="email-label"
                style={{
                  marginBottom: 8,
                  color: "#64748b",
                  fontFamily: "monospace",
                  fontSize: 11,
                  letterSpacing: 1.6,
                  textTransform: "uppercase",
                }}
              >
                Message
              </div>
              <div
                className="email-message-box"
                style={{
                  padding: 20,
                  border: "1px solid #dbe6f3",
                  borderRadius: 16,
                  backgroundColor: "#f8fbff",
                  color: "#1e293b",
                  fontSize: 15,
                  lineHeight: 1.7,
                  whiteSpace: "pre-wrap",
                }}
              >
                {message.replace(/\r\n/g, "\n").split("\n").map((line, i, arr) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < arr.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </div>

              <a
                href={`mailto:${email}?subject=${encodeURIComponent(
                  `Re: Portfolio inquiry from ${name}`
                )}`}
                style={{
                  display: "inline-block",
                  marginTop: 22,
                  padding: "12px 22px",
                  borderRadius: 999,
                  background: "linear-gradient(100deg, #0ea5e9, #2563eb)",
                  color: "#ffffff",
                  fontSize: 14,
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Reply to {name}
              </a>
            </div>

            <div
              className="email-footer"
              style={{
                padding: "16px 34px",
                borderTop: "1px solid #e2ecf7",
                color: "#64748b",
                fontSize: 11,
              }}
            >
              Sent via Akash S Portfolio · akash-portfolio
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}

const labelStyle: React.CSSProperties = {
  width: 90,
  padding: "7px 12px 7px 0",
  color: "#64748b",
  fontFamily: "monospace",
  fontSize: 11,
  letterSpacing: 1.2,
  textTransform: "uppercase",
  verticalAlign: "top",
};

const valueStyle: React.CSSProperties = {
  padding: "7px 0",
  color: "#0f172a",
  fontSize: 14,
  verticalAlign: "top",
};
