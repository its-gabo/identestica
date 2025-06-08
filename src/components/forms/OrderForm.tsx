"use client";

import { useState } from "react";
import { z } from "zod";

const orderFormSchema = z.object({
  name: z.string().min(1, "Nazwa gabinetu lub laboratorium jest wymagana"),
  contactPerson: z.string().min(1, "Osoba do kontaktu jest wymagana"),
  email: z.string().email("Nieprawidłowy format adresu email"),
  phone: z.string().min(9, "Numer telefonu musi mieć co najmniej 9 znaków"),
  nip: z.string().optional(),

  workType: z.enum([
    "Frezowanie",
    "Druk 3D",
    "Projekt CAD",
    "Korekta",
    "Poprawa pliku",
    "Inne",
  ]),
  material: z.string().min(1, "Materiał docelowy jest wymagany"),
  color: z.string().optional(),
  quantity: z.string().min(1, "Liczba elementów jest wymagana"),
  notes: z.string().optional(),

  preferredDate: z.string().optional(),

  billingInfo: z.string().optional(),

  // Nowe pola
  paymentMethod: z.enum(
    ["Przelew 7 dni", "Za pobraniem", "Płatność przy odbiorze", "Inne"],
    {
      errorMap: () => ({ message: "Metoda płatności jest wymagana" }),
    }
  ),

  termsAccepted: z.boolean().refine((val) => val === true, {
    message: "Musisz zapoznać się z regulaminem świadczenia usług",
  }),

  dataProcessingAccepted: z.boolean().refine((val) => val === true, {
    message: "Musisz wyrazić zgodę na przetwarzanie danych osobowych",
  }),
});

type OrderFormData = z.infer<typeof orderFormSchema>;

export default function OrderForm() {
  const [formData, setFormData] = useState<OrderFormData>({
    name: "",
    contactPerson: "",
    email: "",
    phone: "",
    nip: "",

    workType: "Frezowanie",
    material: "",
    color: "",
    quantity: "",
    notes: "",

    preferredDate: "",

    billingInfo: "",
    dataProcessingAccepted: false,
    paymentMethod: "Przelew 7 dni",
    termsAccepted: false,
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof OrderFormData, string>>
  >({});

  const [status, setStatus] = useState<{
    type: "success" | "error" | "loading" | null;
    message: string;
  }>({
    type: null,
    message: "",
  });

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileArray = Array.from(e.target.files);

      const maxFiles = 5;
      if (selectedFiles.length + fileArray.length > maxFiles) {
        alert(
          `Możesz wybrać maksymalnie ${maxFiles} plików. Obecnie masz już ${selectedFiles.length}.`
        );
        return;
      }

      // Sprawdzanie rozmiaru plików (80MB = 80 * 1024 * 1024 bajtów)
      const maxFileSize = 80 * 1024 * 1024;
      const validFiles = fileArray.filter((file) => {
        if (file.size > maxFileSize) {
          alert(`Plik "${file.name}" przekracza maksymalny rozmiar 80MB.`);
          return false;
        }
        return true;
      });

      setSelectedFiles([...selectedFiles, ...validFiles]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles((prevFiles) => {
      const newFiles = [...prevFiles];
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = orderFormSchema.safeParse(formData);

    if (!result.success) {
      const formattedErrors: Partial<Record<keyof OrderFormData, string>> = {};
      result.error.errors.forEach((error) => {
        const path = error.path[0] as keyof OrderFormData;
        formattedErrors[path] = error.message;
      });
      setErrors(formattedErrors);
      return;
    }

    setErrors({});
    setStatus({ type: "loading", message: "Wysyłanie zamówienia..." });

    try {
      // Użyj FormData zamiast JSON
      const formDataToSend = new FormData();
      
      // Dodaj wszystkie pola formularza do FormData
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value.toString());
      });
      
      // Dodaj pliki do FormData
      selectedFiles.forEach((file, index) => {
        formDataToSend.append(`file-${index}`, file);
      });
      
      // Dodaj informację o liczbie plików
      formDataToSend.append('fileCount', selectedFiles.length.toString());

      const response = await fetch("/api/order", {
        method: "POST",
        // Nie ustawiaj Content-Type - przeglądarka zrobi to automatycznie dla FormData
        body: formDataToSend,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Wystąpił błąd podczas wysyłania zamówienia"
        );
      }

      setStatus({
        type: "success",
        message: "Zamówienie zostało wysłane pomyślnie!",
      });

      // Reset form
      setFormData({
        name: "",
        contactPerson: "",
        email: "",
        phone: "",
        nip: "",
        workType: "Frezowanie",
        material: "",
        color: "",
        quantity: "",
        notes: "",
        preferredDate: "",
        billingInfo: "",
        paymentMethod: "Przelew 7 dni",
        termsAccepted: false,
        dataProcessingAccepted: false,
      });

      setSelectedFiles([]);
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Wystąpił błąd podczas wysyłania zamówienia",
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (errors[name as keyof OrderFormData]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: undefined,
      }));
    }

    // Clear status when user starts typing again
    if (status.type) {
      setStatus({ type: null, message: "" });
    }
  };

  return (
    <form
      className="flex flex-col gap-4 font-quicksand"
      onSubmit={handleSubmit}
    >
      {status.type && (
        <div
          className={`p-4 rounded ${
            status.type === "success"
              ? "bg-green-100 text-green-800"
              : status.type === "error"
              ? "bg-red-100 text-red-800"
              : "bg-blue-100 text-blue-800"
          }`}
        >
          {status.message}
        </div>
      )}

      <div className="border-b pb-4 mb-2">
        <h3 className="text-lg font-bold mb-3">1. Dane Zlecającego</h3>
        <div className="flex flex-col md:flex-row gap-3 items-center mb-3">
          <div className="md:w-1/2 w-full">
            <label htmlFor="of-name" className="block mb-2">
              Nazwa gabinetu lub laboratorium
            </label>
            <input
              id="of-name"
              name="name"
              type="text"
              placeholder="Wpisz nazwę gabinetu lub laboratorium"
              className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
                errors.name ? "border-red-500" : ""
              }`}
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          <div className="md:w-1/2 w-full">
            <label htmlFor="of-contactPerson" className="block mb-2">
              Osoba do kontaktu (Imię i nazwisko)
            </label>
            <input
              id="of-contactPerson"
              name="contactPerson"
              type="text"
              placeholder="Wpisz imię i nazwisko"
              className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
                errors.contactPerson ? "border-red-500" : ""
              }`}
              value={formData.contactPerson}
              onChange={handleChange}
            />
            {errors.contactPerson && (
              <p className="text-red-500 text-sm mt-1">
                {errors.contactPerson}
              </p>
            )}
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="of-email" className="block mb-2">
            E-mail roboczy (Otrzymasz na niego potwierdzenie zlecenia)
          </label>
          <input
            id="of-email"
            name="email"
            type="email"
            placeholder="Wpisz email"
            className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
              errors.email ? "border-red-500" : ""
            }`}
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div className="flex gap-4 items-center flex-col md:flex-row">
          <div className="w-full md:w-1/2">
            <label htmlFor="of-phone" className="block mb-2">
              Telefon kontaktowy
            </label>
            <input
              id="of-phone"
              name="phone"
              type="tel"
              placeholder="Wpisz telefon"
              className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
                errors.phone ? "border-red-500" : ""
              }`}
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          <div className="w-full md:w-1/2">
            <label htmlFor="of-nip" className="block mb-2">
              NIP
            </label>
            <input
              id="of-nip"
              name="nip"
              type="text"
              placeholder="Wpisz NIP"
              className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
                errors.nip ? "border-red-500" : ""
              }`}
              value={formData.nip}
              onChange={handleChange}
            />
            {errors.nip && (
              <p className="text-red-500 text-sm mt-1">{errors.nip}</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-b pb-4 mb-2">
        <h3 className="text-lg font-bold mb-3">2. Szczegóły zamówienia</h3>

        <div className="flex flex-col md:flex-row gap-3 items-center mb-3">
          <div className="w-full md:w-1/2">
            <label htmlFor="of-workType" className="block mb-2">
              Rodzaj pracy (zaznacz odpowiednie)
            </label>
            <select
              id="of-workType"
              name="workType"
              className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
                errors.workType ? "border-red-500" : ""
              }`}
              value={formData.workType}
              onChange={handleChange}
            >
              <option value="Frezowanie">Frezowanie</option>
              <option value="Druk 3D">Druk 3D</option>
              <option value="Projekt CAD">Projekt CAD</option>
              <option value="Korekta">Korekta</option>
              <option value="Poprawa pliku">Poprawa pliku</option>
              <option value="Inne">Inne</option>
            </select>
            {errors.workType && (
              <p className="text-red-500 text-sm mt-1">{errors.workType}</p>
            )}
          </div>

          <div className="w-full md:w-1/2">
            <label htmlFor="of-material" className="block mb-2">
              Materiał docelowy: Cyrkon, PMMA, CoCr, Tytan, Inny
            </label>
            <input
              id="of-material"
              name="material"
              type="text"
              placeholder="Wpisz materiał"
              className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
                errors.material ? "border-red-500" : ""
              }`}
              value={formData.material}
              onChange={handleChange}
            />
            {errors.material && (
              <p className="text-red-500 text-sm mt-1">{errors.material}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-3 items-center mb-3">
          <div className="w-full md:w-1/2">
            <label htmlFor="of-color" className="block mb-2">
              Kolor / Odcień (np. A2, BL4)
            </label>
            <input
              id="of-color"
              name="color"
              type="text"
              placeholder="Wpisz kolor/odcień"
              className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
                errors.color ? "border-red-500" : ""
              }`}
              value={formData.color}
              onChange={handleChange}
            />
            {errors.color && (
              <p className="text-red-500 text-sm mt-1">{errors.color}</p>
            )}
          </div>

          <div className="w-full md:w-1/2">
            <label htmlFor="of-quantity" className="block mb-2">
              Liczba elementów (np. 3 korony, 1 most)
            </label>
            <input
              id="of-quantity"
              name="quantity"
              type="text"
              placeholder="Wpisz liczbę elementów"
              className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
                errors.quantity ? "border-red-500" : ""
              }`}
              value={formData.quantity}
              onChange={handleChange}
            />
            {errors.quantity && (
              <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>
            )}
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="of-notes" className="block mb-2">
            Uwagi dla technika (np. &quot;Nie redukować guzka
            podniebiennego&quot;)
          </label>
          <textarea
            id="of-notes"
            name="notes"
            placeholder="Wpisz uwagi"
            className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 min-h-[80px] ${
              errors.notes ? "border-red-500" : ""
            }`}
            value={formData.notes}
            onChange={handleChange}
          />
          {errors.notes && (
            <p className="text-red-500 text-sm mt-1">{errors.notes}</p>
          )}
        </div>
      </div>

      <div className="border-b pb-4 mb-2">
        <h3 className="text-lg font-bold mb-3">3. Pliki do realizacji</h3>
        <p className="mb-2">
          Dodaj swoje pliki (przeciągnij tutaj lub kliknij, aby przesłać):
        </p>
        <div className="border-2 border-dashed border-gray-300 p-6 rounded-md text-center">
          <p className="text-gray-500">Format: STL</p>
          <p className="text-gray-500">
            Maksymalna waga pojedynczego pliku: 80MB
          </p>
          <p className="text-gray-500">Maksymalnie: 5 plików</p>
          <input
            type="file"
            className="hidden"
            id="of-file-upload"
            multiple
            // accept=".stl"
            onChange={handleFileChange}
          />
          <button
            type="button"
            onClick={() => document.getElementById("of-file-upload")?.click()}
            className="mt-3 bg-gray-200 text-gray-700 py-1.5 px-3 rounded hover:bg-gray-300 transition-colors"
          >
            Wybierz pliki
          </button>
        </div>

        {/* Lista wybranych plików */}
        {selectedFiles.length > 0 && (
          <div className="mt-4">
            <h4 className="font-semibold mb-2">Wybrane pliki:</h4>
            <ul className="space-y-2">
              {selectedFiles.map((file, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center bg-gray-50 p-2 rounded"
                >
                  <div className="flex items-center">
                    <span className="text-primary font-medium">
                      {file.name}
                    </span>
                    <span className="text-gray-500 text-sm ml-2">
                      ({(file.size / 1024 / 1024).toFixed(2)} MB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(index)}
                    className="text-red-500 hover:text-red-700"
                    title="Usuń plik"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="border-b pb-4 mb-2">
        <h3 className="text-lg font-bold mb-3">4. Termin i tryb realizacji</h3>
        <div className="mb-3">
          <label htmlFor="of-preferredDate" className="block mb-2">
            Preferowana data wykonania (wybierz datę)
          </label>
          <input
            id="of-preferredDate"
            name="preferredDate"
            type="date"
            className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
              errors.preferredDate ? "border-red-500" : ""
            }`}
            value={formData.preferredDate}
            onChange={handleChange}
          />
          {errors.preferredDate && (
            <p className="text-red-500 text-sm mt-1">{errors.preferredDate}</p>
          )}
        </div>
      </div>

      {/* 5. Faktura i płatność */}
      <div className="mb-4">
        <h3 className="text-lg font-bold mb-3">5. Faktura i płatność</h3>
        <div className="mb-3">
          <label htmlFor="of-billingInfo" className="block mb-2">
            Dane do faktury (jeśli inne niż powyżej): Firma, Adres, NIP
          </label>
          <textarea
            id="of-billingInfo"
            name="billingInfo"
            placeholder="Wpisz dane do faktury"
            className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 min-h-[80px] ${
              errors.billingInfo ? "border-red-500" : ""
            }`}
            value={formData.billingInfo}
            onChange={handleChange}
          />
          {errors.billingInfo && (
            <p className="text-red-500 text-sm mt-1">{errors.billingInfo}</p>
          )}
        </div>

        {/* Dodane pole metody płatności */}
        <div className="mb-3">
          <label htmlFor="of-paymentMethod" className="block mb-2">
            Metoda płatności:
          </label>
          <select
            id="of-paymentMethod"
            name="paymentMethod"
            className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 ${
              errors.paymentMethod ? "border-red-500" : ""
            }`}
            value={formData.paymentMethod}
            onChange={handleChange}
          >
            <option value="Przelew 7 dni">Przelew 7 dni</option>
            <option value="Za pobraniem">Za pobraniem</option>
            <option value="Płatność przy odbiorze">
              Płatność przy odbiorze
            </option>
            <option value="Inne">Inne</option>
          </select>
          {errors.paymentMethod && (
            <p className="text-red-500 text-sm mt-1">{errors.paymentMethod}</p>
          )}
        </div>
      </div>

      {/* 6. Zgody i wysyłka */}
      <div className="mb-4">
        <h3 className="text-lg font-bold mb-3">6. Zgody i wysyłka</h3>

        <div className="mb-3">
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="of-termsAccepted"
              name="termsAccepted"
              checked={formData.termsAccepted}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  termsAccepted: e.target.checked,
                });
                if (errors.termsAccepted) {
                  setErrors({
                    ...errors,
                    termsAccepted: undefined,
                  });
                }
              }}
              className={errors.termsAccepted ? "border-red-500" : ""}
            />
            <label htmlFor="of-termsAccepted" className="text-sm">
              Zapoznałem/am się z regulaminem świadczenia usług
            </label>
          </div>
          {errors.termsAccepted && (
            <p className="text-red-500 text-sm mt-1">{errors.termsAccepted}</p>
          )}
        </div>

        <div className="mb-3">
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="of-dataProcessingAccepted"
              name="dataProcessingAccepted"
              checked={formData.dataProcessingAccepted}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  dataProcessingAccepted: e.target.checked,
                });
                if (errors.dataProcessingAccepted) {
                  setErrors({
                    ...errors,
                    dataProcessingAccepted: undefined,
                  });
                }
              }}
              className={errors.dataProcessingAccepted ? "border-red-500" : ""}
            />
            <label htmlFor="of-dataProcessingAccepted" className="text-sm">
              Wyrażam zgodę na przetwarzanie danych osobowych w celu realizacji
              zlecenia
            </label>
          </div>
          {errors.dataProcessingAccepted && (
            <p className="text-red-500 text-sm mt-1">
              {errors.dataProcessingAccepted}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="bg-primary text-white py-1.5 px-3 rounded w-full cursor-pointer disabled:opacity-70"
        disabled={status.type === "loading"}
      >
        {status.type === "loading" ? "Wysyłanie..." : "Wyślij zamówienie"}
      </button>
    </form>
  );
}
