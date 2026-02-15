import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject|| !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }


await resend.emails.send({
  from: "onboarding@resend.dev",
  to: ["araujosyndroy@gmail.com"],
  subject: subject,
  replyTo: email,
  html: `
    <h2>New Portfolio Message</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Subject:</strong> ${subject}</p>
    <p><strong>Message:</strong><br/>${message}</p>
  `,
});


    return NextResponse.json({ success: true });

  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
