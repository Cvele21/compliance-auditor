"use client"

import { FormEvent, useState } from "react"

import { Button } from "@/components/ui/button"

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function WaitlistForm() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!emailRegex.test(email.trim())) {
      setStatus("error")
      setMessage("Please enter a valid email address.")
      return
    }

    setStatus("success")
    setMessage("You're on the list! We'll be in touch soon.")
    setEmail("")
  }

  return (
    <div className="mx-auto max-w-2xl">
      <form
        className="flex flex-col gap-3 sm:flex-row"
        noValidate
        onSubmit={handleSubmit}
      >
        <label className="sr-only" htmlFor="waitlist-email">
          Email address
        </label>
        <input
          id="waitlist-email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
          aria-invalid={status === "error"}
          className="h-12 flex-1 rounded-full border border-white/20 bg-[#0a0f1e] px-5 text-sm text-white outline-none transition focus:border-[#0066ff] focus:ring-2 focus:ring-[#0066ff]/30"
          required
        />
        <Button
          type="submit"
          className="h-12 rounded-full bg-[#0066ff] px-6 text-sm font-semibold text-white hover:bg-[#1a7aff]"
        >
          Claim My Spot
        </Button>
      </form>
      <p
        aria-live="polite"
        className={`mt-4 min-h-6 text-sm font-medium ${
          status === "success"
            ? "text-[#2bd67b]"
            : status === "error"
              ? "text-[#ff6b6b]"
              : "text-transparent"
        }`}
      >
        {message || "\u00A0"}
      </p>
    </div>
  )
}
