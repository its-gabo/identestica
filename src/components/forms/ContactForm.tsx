"use client";

import { useState } from "react";
import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string().min(2, "Imię i nazwisko musi mieć co najmniej 2 znaki"),
  phone: z.string().min(9, "Numer telefonu musi mieć co najmniej 9 cyfr"),
  email: z.string().email("Podaj prawidłowy adres email"),
  message: z.string().min(10, "Wiadomość musi mieć co najmniej 10 znaków"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormData, string>>
  >({});

  const [status, setStatus] = useState<{
    type: "success" | "error" | "loading" | null;
    message: string;
  }>({
    type: null,
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = contactFormSchema.safeParse(formData);

    if (!result.success) {
      const formattedErrors: Partial<Record<keyof ContactFormData, string>> =
        {};
      result.error.errors.forEach((error) => {
        const path = error.path[0] as keyof ContactFormData;
        formattedErrors[path] = error.message;
      });
      setErrors(formattedErrors);
      return;
    }

    setErrors({});
    setStatus({ type: "loading", message: "Wysyłanie wiadomości..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Wystąpił błąd podczas wysyłania wiadomości"
        );
      }

      setStatus({
        type: "success",
        message: "Wiadomość została wysłana pomyślnie!",
      });

      // Reset form
      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Wystąpił błąd podczas wysyłania wiadomości",
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (errors[name as keyof ContactFormData]) {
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

      <div>
        <label htmlFor="name" className="block mb-2">
          Imię i nazwisko
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Wpisz imię i nazwisko"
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

      <div className="flex gap-4 items-center flex-col md:flex-row">
        <div className="w-full md:w-1/2">
          <label htmlFor="phone" className="block mb-2">
            Telefon
          </label>
          <input
            id="phone"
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
          <label htmlFor="email" className="block mb-2">
            Email
          </label>
          <input
            id="email"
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
      </div>

      <div>
        <label htmlFor="message" className="block mb-2">
          Treść wiadomości
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Treść"
          className={`w-full rounded-sm outline-1 px-3 py-1.5 outline-text focus:outline-primary focus:outline-2 min-h-[100px] ${
            errors.message ? "border-red-500" : ""
          }`}
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && (
          <p className="text-red-500 text-sm mt-1">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="bg-primary text-white py-1.5 px-3 rounded w-full cursor-pointer disabled:opacity-70"
        disabled={status.type === "loading"}
      >
        {status.type === "loading" ? "Wysyłanie..." : "Wyślij"}
      </button>
    </form>
  );
}
