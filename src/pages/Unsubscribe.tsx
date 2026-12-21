import { useMutation, useQuery } from "@tanstack/react-query";
import { CheckCircle2, Leaf, Loader2, MailX } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

type ValidationResult = { valid: boolean; reason?: string };

export default function Unsubscribe() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token")?.trim() ?? "";

  const validation = useQuery({
    queryKey: ["email-unsubscribe", token],
    enabled: !!token,
    retry: false,
    queryFn: async (): Promise<ValidationResult> => {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(token)}`,
        { headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY } },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "This link could not be checked.");
      return data;
    },
  });

  const unsubscribe = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.functions.invoke("handle-email-unsubscribe", {
        body: { token },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      return data as { success?: boolean; reason?: string };
    },
  });

  const alreadyDone =
    validation.data?.reason === "already_unsubscribed" || unsubscribe.data?.reason === "already_unsubscribed";
  const complete = unsubscribe.data?.success || alreadyDone;

  return (
    <main className="min-h-screen bg-mesh flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            {complete ? (
              <CheckCircle2 className="h-6 w-6 text-success" />
            ) : (
              <MailX className="h-6 w-6 text-primary" />
            )}
          </div>
          <div className="mb-2 flex items-center justify-center gap-2 text-primary">
            <Leaf className="h-4 w-4" />
            <span className="text-sm font-semibold">SmartPantry AI</span>
          </div>
          <CardTitle>{complete ? "You’re unsubscribed" : "Email preferences"}</CardTitle>
          <CardDescription>
            {complete
              ? "You will no longer receive app emails from SmartPantry AI. Sign-in and password-reset emails still work."
              : "Confirm that you want to stop receiving app emails from SmartPantry AI."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          {!token && <p className="text-sm text-destructive">This unsubscribe link is incomplete. Please use the link in your email.</p>}
          {token && validation.isPending && (
            <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Checking your link…
            </p>
          )}
          {token && validation.isError && (
            <p className="text-sm text-destructive">This unsubscribe link is invalid or expired.</p>
          )}
          {validation.data?.valid && !complete && (
            <Button onClick={() => unsubscribe.mutate()} disabled={unsubscribe.isPending} className="w-full gap-2">
              {unsubscribe.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              {unsubscribe.isPending ? "Updating…" : "Confirm unsubscribe"}
            </Button>
          )}
          {unsubscribe.isError && (
            <p className="text-sm text-destructive">We could not update your preferences. Please try again.</p>
          )}
          <Button asChild variant="link" className="text-primary">
            <Link to="/">Back to SmartPantry AI</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
