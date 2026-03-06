export function Footer() {
  return (
    <footer className="border-t border-border bg-navy-900/50 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Veridat by Compliance Core. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <a href="https://compliancecore.io" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            compliancecore.io
          </a>
        </div>
      </div>
    </footer>
  )
}
