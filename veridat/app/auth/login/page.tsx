import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Sign in to Veridat</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input type="email" placeholder="Email" />
          <Input type="password" placeholder="Password" />
          <Button className="w-full">Sign In</Button>
          <div className="flex justify-between text-sm text-muted">
            <Link href="/auth/reset-password" className="hover:text-foreground">
              Forgot password?
            </Link>
            <Link href="/auth/signup" className="hover:text-foreground">
              Create account
            </Link>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
