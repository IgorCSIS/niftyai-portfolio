/**
 * Contact form upgrade for Web3Forms.
 *
 * The form in Contact.astro is a real HTML form, so it works with this
 * script absent. When the script runs it adds field-level validation, a
 * fetch submit, and a pending state on the button.
 */

import { writeSalesBrief } from "./brief";

interface Rule {
  name: string;
  message: string;
  test: (value: string) => boolean;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const RULES: Rule[] = [
  { name: "name", message: "Tell me your name so I know who I am replying to.", test: (v) => v.trim().length > 1 },
  { name: "email", message: "That email does not look right. Check it and try again.", test: (v) => EMAIL.test(v.trim()) },
  { name: "message", message: "A sentence or two about the work is enough to start.", test: (v) => v.trim().length > 9 },
];

function setFieldError(form: HTMLFormElement, name: string, message: string | null): void {
  const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`);
  const target = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
  if (!field) return;

  if (message) {
    field.setAttribute("data-invalid", "true");
    field.setAttribute("aria-invalid", "true");
    if (target) {
      target.textContent = message;
      target.classList.remove("hidden");
    }
  } else {
    field.removeAttribute("data-invalid");
    field.removeAttribute("aria-invalid");
    if (target) {
      target.textContent = "";
      target.classList.add("hidden");
    }
  }
}

function showStatus(status: HTMLElement, message: string, tone: "ok" | "error"): void {
  status.textContent = message;
  status.classList.remove("hidden");
  status.classList.toggle("border-signal-500/40", tone === "ok");
  status.classList.toggle("text-signal-300", tone === "ok");
  status.classList.toggle("border-red-400/40", tone === "error");
  status.classList.toggle("text-red-300", tone === "error");
}

export function initNeedPrefill(): void {
  document.querySelectorAll<HTMLAnchorElement>("[data-need]").forEach((link) => {
    link.addEventListener("click", () => {
      const need = document.querySelector<HTMLSelectElement>("#cf-need");
      const value = link.dataset.need;
      if (!need || !value) return;
      const match = Array.from(need.options).find((option) => option.value === value);
      if (match) need.value = value;
    });
  });
}

export function initContactForm(): void {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  if (!form) return;

  const fallbackEmail =
    form.querySelector<HTMLAnchorElement>('a[href^="mailto:"]')?.href.replace("mailto:", "") ?? "";
  const fallbackLine = fallbackEmail ? ` Email me at ${fallbackEmail} instead.` : "";

  const status = document.getElementById("form-status");
  const button = form.querySelector<HTMLButtonElement>("[data-submit]");
  const label = form.querySelector<HTMLElement>("[data-submit-label]");
  const defaultLabel = label?.textContent ?? "Send";

  const refreshBrief = () => writeSalesBrief();
  form.querySelector("#cf-business")?.addEventListener("input", refreshBrief);
  form.querySelector("#cf-website")?.addEventListener("input", refreshBrief);
  form.querySelector("#cf-need")?.addEventListener("change", refreshBrief);

  RULES.forEach((rule) => {
    const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${rule.name}"]`);
    field?.addEventListener("input", () => {
      if (field.getAttribute("data-invalid") === "true" && rule.test(field.value)) {
        setFieldError(form, rule.name, null);
      }
    });
    field?.addEventListener("blur", () => {
      if (field.value.trim() === "") return;
      setFieldError(form, rule.name, rule.test(field.value) ? null : rule.message);
    });
  });

  form.addEventListener("submit", async (event) => {
    const failures = RULES.filter((rule) => {
      const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${rule.name}"]`);
      return !field || !rule.test(field.value);
    });

    RULES.forEach((rule) => {
      const failed = failures.some((f) => f.name === rule.name);
      setFieldError(form, rule.name, failed ? rule.message : null);
    });

    if (failures.length > 0) {
      event.preventDefault();
      if (status) showStatus(status, "A couple of fields need a look before this can send.", "error");
      form.querySelector<HTMLElement>(`[name="${failures[0].name}"]`)?.focus();
      return;
    }

    const honeypot = form.querySelector<HTMLInputElement>('input[name="botcheck"]');
    if (honeypot?.checked) {
      event.preventDefault();
      return;
    }

    if (typeof fetch !== "function") return;

    event.preventDefault();

    writeSalesBrief();

    if (button) button.disabled = true;
    if (label) label.textContent = "Sending";

    try {
      const payload = new FormData(form);
      const response = await fetch(form.action, {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
      });

      const result = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;

      if (response.ok && result?.success) {
        form.reset();
        if (status) {
          showStatus(
            status,
            "Got it. I read everything myself and will reply within one business day.",
            "ok"
          );
        }
        if (label) label.textContent = "Sent";
        return;
      }

      if (status) {
        showStatus(status, `That did not go through.${fallbackLine}`, "error");
      }
    } catch {
      if (status) {
        showStatus(
          status,
          `Network trouble on the way out. Try again in a moment.${fallbackLine}`,
          "error"
        );
      }
    } finally {
      if (button && label?.textContent !== "Sent") {
        button.disabled = false;
        if (label) label.textContent = defaultLabel;
      }
    }
  });
}
