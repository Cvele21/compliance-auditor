import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DocumentList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Generated Documents</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted">
          No SSP or POA&amp;M generated yet. Complete your assessment to unlock document generation.
        </p>
      </CardContent>
    </Card>
  );
}
