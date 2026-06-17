import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
    try {
        const { name, email, message } = await request.json();

        if (!name || !email || !message) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: {
                user: "suhaibq55@gmail.com",
                pass: process.env.EMAIL_SERVER_PASSWORD,
            },
        });

        const mailOptions = {
            from: `"Portfolio Contact" <suhaibq55@gmail.com>`,
            to: "suhaibq55@gmail.com",
            replyTo: email,
            subject: `🚀 Portfolio Contact Form: Message from ${name}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f7; color: #333;">
                    <div style="max-w: 600px; margin: 0 auto; background: #fff; padding: 30px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
                        <h2 style="color: #2563eb; margin-top: 0; font-size: 20px; border-bottom: 2px solid #f4f4f7; padding-bottom: 10px;">New Portfolio Dispatch Received</h2>
                        
                        <p style="margin: 15px 0;"><strong>Sender Name:</strong> ${name}</p>
                        <p style="margin: 15px 0;"><strong>Sender Email:</strong> <a href="mailto:${email}" style="color: #2563eb; text-decoration: none;">${email}</a></p>
                        
                        <div style="margin-top: 25px; padding: 20px; background-color: #f8fafc; border-left: 4px solid #2563eb; border-radius: 4px;">
                            <strong style="display: block; margin-bottom: 8px; color: #475569;">Message Content:</strong>
                            <p style="margin: 0; line-height: 1.6; color: #1e293b; white-space: pre-wrap;">${message}</p>
                        </div>
                    </div>
                </div>
            `,
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error("Backend mail delivery error:", error);
        return NextResponse.json({ error: "Failed to transmit email package" }, { status: 500 });
    }
}