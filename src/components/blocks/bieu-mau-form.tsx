"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { translate } from "@/lib/i18n/content";

export function BieuMauForm({ defaultChuDe, locale = "vi" }: { defaultChuDe?: string; locale?: Locale }) {
  const d = getDictionary(locale).form;
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    try {
      const data = Object.fromEntries(new FormData(form).entries());
      const res = await fetch("/api/gui-bieu-mau", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("error");
        setError(typeof json.error === "string" ? translate(locale, json.error) : d.error);
      }
    } catch {
      setStatus("error");
      setError(d.networkError);
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="border border-muted border-t-[3px] border-t-accent bg-paper p-6 sm:p-7">
        <p className="font-serif text-2xl font-semibold text-ink">{d.received}</p>
        <p className="mt-2 font-body text-sm leading-relaxed text-neutral-700">{d.thanks}</p>
        <Button variant="secondary" className="mt-5 border-muted hover:border-ink" onClick={() => setStatus("idle")}>
          {d.another}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} aria-busy={status === "sending"} className="relative space-y-5">
      <div aria-hidden className="absolute left-[-9999px]">
        <label>
          {d.honeypot}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label={d.name} required>
          <Input
            name="hoTen"
            required
            autoComplete="name"
            placeholder={locale === "en" ? "Nguyen Van A…" : "Nguyễn Văn A…"}
          />
        </Field>
        <Field label={d.contact}>
          <Input
            name="lienHe"
            type="text"
            autoComplete="email"
            spellCheck={false}
            placeholder={locale === "en" ? "name@example.com or phone" : "ten@example.com hoặc số điện thoại"}
          />
        </Field>
      </div>
      <Field label={d.topic} required>
        <Select name="chuDe" required defaultValue={defaultChuDe ?? ""}>
          <option value="" disabled>
            {d.choose}
          </option>
          {d.topics.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label={d.content} required>
        <Textarea
          name="noiDung"
          required
          maxLength={5000}
          placeholder={locale === "en" ? "Write your question or intention…" : "Nhập câu hỏi, thông tin hoặc ý nguyện…"}
        />
      </Field>
      <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1 font-body text-sm leading-relaxed text-neutral-700">
        <input
          type="checkbox"
          name="riengTu"
          value="1"
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[var(--color-accent)]"
        />
        <span>{d.privacy}</span>
      </label>
      {status === "error" && (
        <p role="alert" className="border border-muted border-l-[3px] border-l-accent bg-paper p-3.5 font-body text-sm text-ink">
          {error}
        </p>
      )}
      <Button
        type="submit"
        disabled={status === "sending"}
        className="w-full sm:w-auto"
      >
        {status === "sending" ? d.sending : d.send}
      </Button>
    </form>
  );
}
