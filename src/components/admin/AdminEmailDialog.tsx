import { useEffect, useState } from "react";
import { Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import type { AdminUser } from "@/hooks/useAdmin";
import { ADMIN_EMAIL_LIMITS, validateAdminEmail } from "@/lib/adminEmail";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  user: AdminUser | null;
  onOpenChange: (open: boolean) => void;
  onSend: (user: AdminUser, subject: string, message: string) => Promise<{ error?: string }>;
}

export function AdminEmailDialog({ user, onOpenChange, onSend }: Props) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) {
      setSubject("");
      setMessage("");
    }
  }, [user?.user_id]);

  const handleSend = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) return;

    const validationError = validateAdminEmail(subject, message);
    if (validationError) {
      toast.error(validationError);
      return;
    }

    setBusy(true);
    const { error } = await onSend(user, subject.trim(), message.trim());
    setBusy(false);

    if (error) {
      toast.error(error);
      return;
    }

    toast.success(`Email queued for ${user.email}`);
    onOpenChange(false);
  };

  return (
    <Dialog open={!!user} onOpenChange={(open) => !busy && onOpenChange(open)}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            Email {user?.display_name ?? "member"}
          </DialogTitle>
          <DialogDescription>
            This goes to the address used to sign up: <span className="font-medium">{user?.email}</span>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSend} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="admin-email-subject">Subject</Label>
            <Input
              id="admin-email-subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              maxLength={ADMIN_EMAIL_LIMITS.subject}
              placeholder="A quick note about your account"
              disabled={busy}
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="admin-email-message">Message</Label>
              <span className="text-xs text-muted-foreground">
                {message.length}/{ADMIN_EMAIL_LIMITS.message}
              </span>
            </div>
            <Textarea
              id="admin-email-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={ADMIN_EMAIL_LIMITS.message}
              placeholder="Write your account or support message…"
              className="min-h-40 resize-y"
              disabled={busy}
            />
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            For one-to-one account and support messages only. Promotional or bulk emails are not supported.
          </p>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={busy}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy} className="gap-2">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
              {busy ? "Queueing…" : "Send email"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
