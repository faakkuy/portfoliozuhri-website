import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, message } = body;

    // === Validasi server-side ===
    if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { success: false, error: "Semua field wajib diisi." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Format email tidak valid." },
        { status: 400 }
      );
    }

    // === Kirim email ===
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // ganti setelah domain diverifikasi
      to: "pratistozuhri@gmail.com",
      replyTo: email,
      subject: `Pesan baru dari ${firstName} ${lastName}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px;">
          <h2>Pesan Baru dari Portfolio</h2>
          <p><strong>Nama:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Pesan:</strong></p>
          <p style="white-space: pre-wrap; background:#f5f5f5; padding:12px; border-radius:8px;">${message}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { success: false, error: "Gagal mengirim email. Coba lagi nanti." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Server error:", err);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}