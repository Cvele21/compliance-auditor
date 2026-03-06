'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/components/ui/use-toast'
import { Separator } from '@/components/ui/separator'
import { Settings, Bot, Loader2, CheckCircle } from 'lucide-react'
import type { AIProvider } from '@/types'

export default function SettingsPage() {
  const [aiProvider, setAiProvider] = useState<AIProvider>('openai')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    async function loadSettings() {
      try {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        const { data: settings } = await supabase
          .from('user_settings')
          .select('preferred_ai_provider')
          .eq('user_id', user.id)
          .single()

        if (settings?.preferred_ai_provider) {
          setAiProvider(settings.preferred_ai_provider as AIProvider)
        }
      } catch (error) {
        console.error('Failed to load settings:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadSettings()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      const { error } = await supabase
        .from('user_settings')
        .upsert({
          user_id: user.id,
          preferred_ai_provider: aiProvider,
        }, {
          onConflict: 'user_id',
        })

      if (error) throw error

      toast({
        title: 'Settings saved',
        description: 'Your AI provider preference has been updated.',
      })
    } catch (error) {
      toast({
        title: 'Save failed',
        description: 'Failed to save settings. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account preferences and AI configuration
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>AI Provider</CardTitle>
              <CardDescription>
                Choose which AI model to use for document analysis
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="ai-provider">Preferred AI Provider</Label>
            <Select value={aiProvider} onValueChange={(v) => setAiProvider(v as AIProvider)}>
              <SelectTrigger id="ai-provider" className="w-full">
                <SelectValue placeholder="Select AI provider" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="openai">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">OpenAI GPT-4</span>
                  </div>
                </SelectItem>
                <SelectItem value="anthropic">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Anthropic Claude</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              {aiProvider === 'openai' 
                ? 'Uses OpenAI GPT-4 Turbo for comprehensive document analysis with structured JSON responses.'
                : 'Uses Anthropic Claude for detailed compliance analysis with natural language understanding.'}
            </p>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium">API Configuration</p>
              <p className="text-xs text-muted-foreground">
                API keys are configured securely on the server
              </p>
            </div>
            <CheckCircle className="h-5 w-5 text-green-500" />
          </div>

          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Changes'
            )}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About AI Analysis</CardTitle>
          <CardDescription>
            How our AI-powered compliance analysis works
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="p-4 bg-slate-50 rounded-lg">
              <h4 className="font-medium text-slate-900 mb-2">OpenAI GPT-4</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Advanced reasoning capabilities</li>
                <li>Structured JSON output</li>
                <li>Excellent at document comprehension</li>
                <li>Fast response times</li>
              </ul>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <h4 className="font-medium text-slate-900 mb-2">Anthropic Claude</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Nuanced understanding</li>
                <li>Strong safety alignment</li>
                <li>Detailed explanations</li>
                <li>Consistent analysis quality</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Both providers analyze your documents for PII, financial data exposure, 
            GDPR/CCPA compliance issues, security vulnerabilities, and contract risks.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
