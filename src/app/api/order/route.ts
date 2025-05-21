import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      contactPerson,
      email,
      phone,
      nip,
      workType,
      material,
      color,
      quantity,
      notes,
      preferredDate,
      billingInfo,
    } = body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.NEXT_PUBLIC_EMAIL_USER,
        pass: process.env.NEXT_PUBLIC_EMAIL_APP_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.NEXT_PUBLIC_EMAIL_USER,
      to: process.env.NEXT_PUBLIC_EMAIL_TO,
      subject: `Nowe zamówienie od ${name}`,
      text: `
        Dane Zlecającego:
        Nazwa gabinetu/laboratorium: ${name}
        Osoba do kontaktu: ${contactPerson}
        Email: ${email}
        Telefon: ${phone}
        NIP: ${nip || "Nie podano"}
        
        Szczegóły zamówienia:
        Rodzaj pracy: ${workType}
        Materiał docelowy: ${material}
        Kolor/Odcień: ${color || "Nie podano"}
        Liczba elementów: ${quantity}
        Uwagi: ${notes || "Brak uwag"}
        
        Termin realizacji:
        Preferowana data: ${preferredDate || "Nie określono"}
        
        Dane do faktury:
        ${billingInfo || "Takie same jak dane zlecającego"}
      `,
      html: `
        <h2>Nowe zamówienie</h2>
        
        <h3>Dane Zlecającego:</h3>
        <p><strong>Nazwa gabinetu/laboratorium:</strong> ${name}</p>
        <p><strong>Osoba do kontaktu:</strong> ${contactPerson}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${phone}</p>
        <p><strong>NIP:</strong> ${nip || "Nie podano"}</p>
        
        <h3>Szczegóły zamówienia:</h3>
        <p><strong>Rodzaj pracy:</strong> ${workType}</p>
        <p><strong>Materiał docelowy:</strong> ${material}</p>
        <p><strong>Kolor/Odcień:</strong> ${color || "Nie podano"}</p>
        <p><strong>Liczba elementów:</strong> ${quantity}</p>
        <p><strong>Uwagi:</strong> ${
          notes ? notes.replace(/\n/g, "<br>") : "Brak uwag"
        }</p>
        
        <h3>Termin realizacji:</h3>
        <p><strong>Preferowana data:</strong> ${
          preferredDate || "Nie określono"
        }</p>
        
        <h3>Dane do faktury:</h3>
        <p>${
          billingInfo
            ? billingInfo.replace(/\n/g, "<br>")
            : "Takie same jak dane zlecającego"
        }</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Wystąpił błąd podczas wysyłania zamówienia" },
      { status: 500 }
    );
  }
}
