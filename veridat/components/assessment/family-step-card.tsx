import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface FamilyStepCardProps {
  family: string;
  controls: number;
}

export function FamilyStepCard({ family, controls }: FamilyStepCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{family}</CardTitle>
        <CardDescription>{controls} controls mapped to this step</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted">Question content will be rendered in Phase 4.</p>
      </CardContent>
    </Card>
  );
}
