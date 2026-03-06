import { FileText } from 'lucide-react'

export function AdminDocuments() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="glass-card p-6">
          <span className="text-xs text-muted-foreground">Total SSPs Generated</span>
          <p className="text-3xl font-bold text-white mt-1">0</p>
        </div>
        <div className="glass-card p-6">
          <span className="text-xs text-muted-foreground">Total POA&Ms Generated</span>
          <p className="text-3xl font-bold text-white mt-1">0</p>
        </div>
        <div className="glass-card p-6">
          <span className="text-xs text-muted-foreground">Total Downloads</span>
          <p className="text-3xl font-bold text-white mt-1">0</p>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-semibold text-white mb-4">Document Generation Log</h3>
        <div className="text-center py-8">
          <FileText className="h-8 w-8 text-muted-foreground/50 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No documents generated yet</p>
        </div>
      </div>
    </div>
  )
}
