import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { writeFile, unlink, rm } from "fs/promises";
import { join } from "path";
import { mkdir } from "fs/promises";

export async function POST(request: Request) {
  let uploadDir = "";

  try {
    // Użyj formData zamiast json
    const formData = await request.formData();

    // Pobierz dane formularza
    const name = formData.get("name") as string;
    const contactPerson = formData.get("contactPerson") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const nip = formData.get("nip") as string;
    const workType = formData.get("workType") as string;
    const material = formData.get("material") as string;
    const color = formData.get("color") as string;
    const quantity = formData.get("quantity") as string;
    const notes = formData.get("notes") as string;
    const preferredDate = formData.get("preferredDate") as string;
    const billingInfo = formData.get("billingInfo") as string;
    const paymentMethod = formData.get("paymentMethod") as string;

    const shippingMethod = formData.get("shippingMethod") as string;
    const differentShippingAddress =
      formData.get("differentShippingAddress") === "true";
    const shippingAddress = formData.get("shippingAddress") as string;
    const shippingCity = formData.get("shippingCity") as string;
    const shippingPostalCode = formData.get("shippingPostalCode") as string;
    const shippingContactPerson = formData.get(
      "shippingContactPerson"
    ) as string;
    const shippingEmail = formData.get("shippingEmail") as string;
    const shippingPhone = formData.get("shippingPhone") as string;

    // Zgody
    const termsAccepted = formData.get("termsAccepted") === "true";
    const dataProcessingAccepted =
      formData.get("dataProcessingAccepted") === "true";

    // Pobierz liczbę plików
    const fileCount = parseInt(formData.get("fileCount") as string) || 0;

    // Przygotuj katalog tymczasowy dla plików
    uploadDir = join(process.cwd(), "uploads", Date.now().toString());
    await mkdir(uploadDir, { recursive: true });

    // Zapisz pliki i przygotuj załączniki
    const attachments = [];
    const filePaths = [];

    for (let i = 0; i < fileCount; i++) {
      const file = formData.get(`file-${i}`) as File;
      if (file) {
        const buffer = Buffer.from(await file.arrayBuffer());
        const filePath = join(uploadDir, file.name);
        await writeFile(filePath, buffer);
        filePaths.push(filePath);

        attachments.push({
          filename: file.name,
          path: filePath,
        });
      }
    }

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
        
        Metoda płatności:
        ${paymentMethod}
        
        Dane wysyłki:
        Metoda wysyłki: ${shippingMethod}
        ${
          shippingMethod !== "Odbiór osobisty"
            ? `
        Adres wysyłki: ${shippingAddress || ""}
        Miasto: ${shippingCity || ""}
        Kod pocztowy: ${shippingPostalCode || ""}
        ${
          differentShippingAddress
            ? `
        Osoba do kontaktu: ${shippingContactPerson || ""}
        Email: ${shippingEmail || ""}
        Telefon: ${shippingPhone || ""}`
            : ""
        }`
            : ""
        }
        
        Zgody:
        Akceptacja regulaminu: ${termsAccepted ? "Tak" : "Nie"}
        Zgoda na przetwarzanie danych: ${dataProcessingAccepted ? "Tak" : "Nie"}
        
        Załączniki:
        ${attachments.map((a) => a.filename).join(", ") || "Brak załączników"}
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
        
        <h3>Metoda płatności:</h3>
        <p>${paymentMethod}</p>
        
        <h3>Dane wysyłki:</h3>
        <p><strong>Metoda wysyłki:</strong> ${shippingMethod}</p>
        ${
          shippingMethod !== "Odbiór osobisty"
            ? `
        <p><strong>Adres wysyłki:</strong> ${shippingAddress || ""}</p>
        <p><strong>Miasto:</strong> ${shippingCity || ""}</p>
        <p><strong>Kod pocztowy:</strong> ${shippingPostalCode || ""}</p>
        ${
          differentShippingAddress
            ? `
        <p><strong>Osoba do kontaktu:</strong> ${
          shippingContactPerson || ""
        }</p>
        <p><strong>Email:</strong> ${shippingEmail || ""}</p>
        <p><strong>Telefon:</strong> ${shippingPhone || ""}</p>`
            : ""
        }`
            : ""
        }
        
        <h3>Zgody:</h3>
        <p><strong>Akceptacja regulaminu:</strong> ${
          termsAccepted ? "Tak" : "Nie"
        }</p>
        <p><strong>Zgoda na przetwarzanie danych:</strong> ${
          dataProcessingAccepted ? "Tak" : "Nie"
        }</p>
        
        <h3>Załączniki:</h3>
        <p>${
          attachments.map((a) => a.filename).join("<br>") || "Brak załączników"
        }</p>
      `,
      attachments: attachments,
    };

    await transporter.sendMail(mailOptions);

    // Usuń pliki po wysłaniu e-maila
    for (const filePath of filePaths) {
      await unlink(filePath).catch((err) =>
        console.error(`Błąd podczas usuwania pliku ${filePath}:`, err)
      );
    }

    // Usuń katalog tymczasowy
    await rm(uploadDir, { recursive: true, force: true }).catch((err) =>
      console.error(`Błąd podczas usuwania katalogu ${uploadDir}:`, err)
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);

    // Spróbuj usunąć katalog tymczasowy w przypadku błędu
    if (uploadDir) {
      try {
        await rm(uploadDir, { recursive: true, force: true });
      } catch (cleanupError) {
        console.error(
          `Błąd podczas czyszczenia katalogu ${uploadDir}:`,
          cleanupError
        );
      }
    }

    return NextResponse.json(
      { error: "Wystąpił błąd podczas wysyłania zamówienia" },
      { status: 500 }
    );
  }
}
