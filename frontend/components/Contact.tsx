"use client";

import { useState, useRef } from "react";

export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formRef.current) return;

    const form = formRef.current;
    const formData = new FormData(form);

    // Honeypot check
    if (formData.get("_honey")) {
      // Bot detected — silently ignore
      return;
    }

    setStatus("loading");
    setMessage(null);

    try {
      // Add helpful Formspree fields: _replyto and _subject
      const nameValue = (formData.get("name") || "").toString();
      const emailValue = (formData.get("email") || "").toString();
      if (emailValue) formData.set("_replyto", emailValue);
      formData.set("_subject", `Mensaje desde el portafolio — ${nameValue}`);

      const res = await fetch(form.action, {
        method: form.method || "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (res.ok) {
        const successMessage = "¡Gracias! Tu mensaje ha sido enviado correctamente.";
        setStatus("success");
        setMessage(successMessage);
        form.reset();
        const live = document.getElementById("form-status");
        if (live) {
          live.textContent = successMessage;
        }
      } else {
        const data = await res.json().catch(() => null);
        const errMsg =
          data && data.error ? data.error : "Error al enviar el formulario.";
        setStatus("error");
        setMessage(errMsg);
        const live = document.getElementById("form-status");
        if (live) {
          live.textContent = errMsg;
        }
      }
    } catch {
      const networkMessage = "Error de red. Por favor inténtalo de nuevo más tarde.";
      setStatus("error");
      setMessage(networkMessage);
      const live = document.getElementById("form-status");
      if (live) {
        live.textContent = networkMessage;
      }
    }
  }

  return (
    <section
      id="contact"
      className="relative isolate bg-white dark:bg-black py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Hablemos
          </h2>
          <p className="mt-2 text-lg leading-8 text-gray-600 dark:text-gray-300">
            ¿Tienes un proyecto en mente? Envíame un mensaje directo aquí abajo.
          </p>
        </div>

        <div aria-live="polite" className="sr-only" id="form-status" />

        <form
          ref={formRef}
          action="https://formspree.io/f/mnjvzdnd"
          method="POST"
          onSubmit={handleSubmit}
          className="mx-auto mt-16 max-w-xl sm:mt-20"
        >
          {/* Honeypot - campo oculto para bots */}
          <input
            type="text"
            name="_honey"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {/* Nombre */}
            <div className="sm:col-span-2">
              <label
                htmlFor="name"
                className="block text-sm font-semibold leading-6 text-gray-900 dark:text-white"
              >
                Nombre
              </label>
              <div className="mt-2.5">
                <input
                  type="text"
                  name="name"
                  id="name"
                  autoComplete="name"
                  required
                  className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-zinc-900 dark:ring-zinc-700 dark:text-white"
                />
              </div>
            </div>

            {/* Email */}
            <div className="sm:col-span-2">
              <label
                htmlFor="email"
                className="block text-sm font-semibold leading-6 text-gray-900 dark:text-white"
              >
                Email
              </label>
              <div className="mt-2.5">
                <input
                  type="email"
                  name="email"
                  id="email"
                  autoComplete="email"
                  required
                  className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-zinc-900 dark:ring-zinc-700 dark:text-white"
                />
              </div>
            </div>

            {/* Mensaje */}
            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="block text-sm font-semibold leading-6 text-gray-900 dark:text-white"
              >
                Mensaje
              </label>
              <div className="mt-2.5">
                <textarea
                  name="message"
                  id="message"
                  rows={6}
                  required
                  className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-zinc-900 dark:ring-zinc-700 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div className="mt-6">
            {status === "success" && (
              <div className="rounded-md bg-green-50 p-4 mb-4">
                <p className="text-sm text-green-700">
                  ¡Gracias! Tu mensaje ha sido enviado.
                </p>
              </div>
            )}
            {status === "error" && (
              <div className="rounded-md bg-red-50 p-4 mb-4">
                <p className="text-sm text-red-700">
                  {message || "Error al enviar el mensaje."}
                </p>
              </div>
            )}
          </div>

          <div className="mt-10">
            <button
              type="submit"
              disabled={status === "loading"}
              className="block w-full rounded-md bg-blue-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors disabled:opacity-60"
            >
              {status === "loading" ? "Enviando..." : "Enviar Mensaje"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
