import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function StatusCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Compliance Status</CardTitle>
        <CardDescription>Track CMMC progress in one place</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted">Assessment status: Not started</p>
      </CardContent>
    </Card>
  );
}
