import { StatusCard } from "@/components/dashboard/status-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="mt-2 text-muted">Protected route for authenticated users.</p>
      </div>

      <StatusCard />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Controls Completed</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">0 / 110</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Documents Generated</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">0</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Open Gaps</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">--</CardContent>
        </Card>
      </div>
    </section>
  );
}
