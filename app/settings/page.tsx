import Link from 'next/link'

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Settings</h1>
      <div className="rounded-xl border border-white/12 bg-[#0d1526] p-6">
        <h2 className="font-semibold mb-4">Account</h2>
        <p className="text-[#94a3b8]">Account management coming in Phase 2</p>
      </div>
      <div className="rounded-xl border border-white/12 bg-[#0d1526] p-6">
        <h2 className="font-semibold mb-4">Billing</h2>
        <p className="text-[#94a3b8] mb-4">Stripe billing will be built in Phase 6</p>
        <Link
          href="/settings/billing"
          className="text-[#0066ff] hover:underline font-medium"
        >
          Go to Billing →
        </Link>
      </div>
    </div>
  )
}
