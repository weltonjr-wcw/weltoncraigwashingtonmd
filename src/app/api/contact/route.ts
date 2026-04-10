import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { name, email, organization, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const { error } = await resend.emails.send({
      from: "Website Contact <contact@weltoncraigwashingtonmd.com>",
      to: ["weltonjr@gmail.com"],
      replyTo: email,
      subject: `Speaking Inquiry from ${name}${organization ? ` (${organization})` : ""}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #C9A84C;">New Speaking Inquiry</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #555;">Name</td>
              <td style="padding: 8px 0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #555;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            ${organization ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #555;">Organization</td>
              <td style="padding: 8px 0;">${organization}</td>
            </tr>` : ""}
          </table>
          <hr style="margin: 20px 0; border: 1px solid #eee;" />
          <h3 style="color: #555;">Message</h3>
          <p style="line-height: 1.7; color: #333;">${message.replace(/\n/g, "<br>")}</p>
          <hr style="margin: 20px 0; border: 1px solid #eee;" />
          <p style="font-size: 12px; color: #999;">Sent from weltoncraigwashingtonmd.com</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
