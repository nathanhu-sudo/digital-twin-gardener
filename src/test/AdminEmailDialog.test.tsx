import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AdminEmailDialog } from "@/components/admin/AdminEmailDialog";
import type { AdminUser } from "@/hooks/useAdmin";

const member = {
  user_id: "member-1",
  email: "member@example.com",
  display_name: "Alex",
  avatar_url: null,
  plan: "free",
  plan_status: "active",
  is_lifetime: false,
  plan_started_at: null,
  plan_expires_at: null,
  tags: [],
  joined_at: null,
  last_sign_in_at: null,
  total_items: 0,
  active_items: 0,
  consumed_items: 0,
  tossed_items: 0,
  total_saved_kg: 0,
  total_wasted_kg: 0,
  last_activity: null,
  signup_country: null,
  signup_country_code: null,
  signup_city: null,
  signup_region: null,
  signup_ip: null,
  last_country: null,
  last_country_code: null,
  last_city: null,
  last_ip: null,
  last_org: null,
  vpn_suspected: false,
  vpn_reason: null,
} satisfies AdminUser;

describe("AdminEmailDialog", () => {
  it("uses the member's sign-up address and sends the entered message", async () => {
    const onSend = vi.fn().mockResolvedValue({});
    render(<AdminEmailDialog user={member} onOpenChange={vi.fn()} onSend={onSend} />);

    expect(screen.getByText("member@example.com")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Subject"), { target: { value: "Account update" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Your account is ready." } });
    fireEvent.click(screen.getByRole("button", { name: "Send email" }));

    await waitFor(() => {
      expect(onSend).toHaveBeenCalledWith(member, "Account update", "Your account is ready.");
    });
  });
});
