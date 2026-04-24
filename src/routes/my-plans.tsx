import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { useRole, type PurchasedPlan, type PartnerTier } from "@/lib/role-context";
import { cn } from "@/lib/utils";
import {
  Award, CheckCircle2, Clock, AlertTriangle, RefreshCw,
  ArrowLeft, Sparkles, ShieldX, Calendar, Receipt, CreditCard,
} from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/my-plans")({
  head: () => ({ meta: [{ title: "My Plans — TechNova" }] }),
  component: MyPlansPage,
});

function tierColor(tier: PartnerTier) {
  if (tier === "Silver")   return "from-slate-300 to-slate-500";
  if (tier === "Gold")     return "from-amber-300 to-amber-600";
  return "from-purple-400 to-indigo-600";
}

function tierBadgeClass(tier: PartnerTier) {
  if (tier === "Silver")   return "bg-slate-100 text-slate-700 border-slate-300";
  if (tier === "Gold")     return "bg-amber-100 text-amber-800 border-amber-300";
  return "bg-purple-100 text-purple-800 border-purple-300";
}

function statusBadge(status: PurchasedPlan["status"]) {
  if (status === "active")
    return <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700"><CheckCircle2 className="h-3 w-3" />Active</span>;
  if (status === "refund_initiated")
    return <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-orange-700"><Clock className="h-3 w-3" />Refund Initiated</span>;
  return <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-500"><ShieldX className="h-3 w-3" />Refunded</span>;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function MyPlansPage() {
  const navigate = useNavigate();
  const { purchasedPlans, initiateRefund } = useRole();
  const [refundPlan, setRefundPlan] = useState<PurchasedPlan | null>(null);
  const [refundStep, setRefundStep] = useState<"confirm" | "processing" | "done">("confirm");

  const handleRefund = () => {
    if (!refundPlan) return;
    setRefundStep("processing");
    setTimeout(() => {
      initiateRefund(refundPlan.orderId);
      setRefundStep("done");
    }, 2000);
  };

  const closeRefundDialog = () => {
    setRefundPlan(null);
    setRefundStep("confirm");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground" onClick={() => navigate({ to: "/" })}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
      </div>

      <PageHeader title="My Plans" description="Manage your purchased partner plans and subscriptions." />

      {purchasedPlans.length === 0 ? (
        /* Empty state */
        <Card className="p-10 text-center space-y-4">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <Sparkles className="h-8 w-8 text-muted-foreground" />
            </div>
          </div>
          <h3 className="text-lg font-semibold">No plans purchased yet</h3>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Choose a Silver, Gold, or Platinum partner plan to unlock exclusive benefits and access the partner dashboard.
          </p>
          <Button onClick={() => navigate({ to: "/partner-plan" })} className="gap-2 mt-2">
            <Sparkles className="h-4 w-4" /> View Available Plans
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {purchasedPlans.map((plan) => (
            <Card key={plan.orderId} className="relative overflow-hidden p-0">
              {/* Gradient top bar */}
              <div className={cn("h-1.5 w-full bg-gradient-to-r", tierColor(plan.tier))} />

              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  {/* Left: Plan info */}
                  <div className="flex items-center gap-4">
                    <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shrink-0", tierColor(plan.tier))}>
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-bold">{plan.tier} Partner Plan</h3>
                        {statusBadge(plan.status)}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">Revenue commitment: {plan.price}/yr</p>
                    </div>
                  </div>

                  {/* Right: Action */}
                  {plan.status === "active" && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="shrink-0 text-xs border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                      onClick={() => { setRefundPlan(plan); setRefundStep("confirm"); }}
                    >
                      <RefreshCw className="h-3.5 w-3.5 mr-1" /> Request Refund
                    </Button>
                  )}
                  {plan.status === "refund_initiated" && (
                    <Badge variant="outline" className="shrink-0 text-orange-600 border-orange-300 text-xs">
                      Processing 3–5 days
                    </Badge>
                  )}
                </div>

                <Separator className="my-4" />

                {/* Order details */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 text-sm">
                  <div className="space-y-0.5">
                    <p className="text-xs text-muted-foreground flex items-center gap-1"><Receipt className="h-3 w-3" /> Order ID</p>
                    <p className="font-mono text-xs font-semibold">{plan.orderId}</p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" /> Purchased On</p>
                    <p className="font-semibold text-xs">{formatDate(plan.purchasedAt)}</p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs text-muted-foreground flex items-center gap-1"><CreditCard className="h-3 w-3" /> Amount</p>
                    <p className="font-semibold text-xs">{plan.price}/yr</p>
                  </div>
                </div>

                {/* Refund initiated info */}
                {plan.status === "refund_initiated" && (
                  <div className="mt-4 rounded-xl bg-orange-50 border border-orange-200 px-4 py-3 flex items-start gap-3">
                    <Clock className="h-4 w-4 text-orange-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-orange-700">Refund Initiated</p>
                      <p className="text-xs text-orange-600 mt-0.5">
                        Your refund is being processed. Amount will be credited back to your original payment method within <strong>3–5 business days</strong>. Your partner access has been revoked.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}

          {/* Upgrade / explore more */}
          <Card className="p-4 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">Want a different plan?</p>
                <p className="text-xs text-muted-foreground mt-0.5">Upgrade to Platinum or explore all available tiers.</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => navigate({ to: "/partner-plan" })} className="shrink-0 gap-1.5">
                <Sparkles className="h-3.5 w-3.5" /> View Plans
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Refund Dialog */}
      <Dialog open={!!refundPlan} onOpenChange={closeRefundDialog}>
        <DialogContent className="max-w-sm p-0 overflow-hidden">
          {refundPlan && (
            <>
              <div className={cn("h-1.5 w-full bg-gradient-to-r", tierColor(refundPlan.tier))} />
              <div className="p-6 space-y-4">

                {refundStep === "confirm" && (
                  <>
                    <DialogHeader>
                      <div className="flex items-center gap-3 mb-1">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100">
                          <AlertTriangle className="h-5 w-5 text-red-500" />
                        </div>
                        <div>
                          <DialogTitle>Request Refund</DialogTitle>
                          <p className="text-xs text-muted-foreground">{refundPlan.tier} Partner Plan</p>
                        </div>
                      </div>
                      <DialogDescription asChild>
                        <div className="space-y-3 text-left">
                          <p className="text-sm text-muted-foreground">
                            Are you sure you want to request a refund for your <span className="font-semibold text-foreground">{refundPlan.tier} Partner Plan</span>?
                          </p>
                          <div className="rounded-xl bg-red-50 border border-red-200 p-3 space-y-1.5">
                            <p className="text-xs font-semibold text-red-700">What happens after refund:</p>
                            {[
                              "Partner access will be revoked immediately",
                              "Partner dashboard & comms access removed",
                              "Amount refunded in 3–5 business days",
                              "You can re-apply for a plan anytime",
                            ].map((item) => (
                              <div key={item} className="flex items-start gap-2 text-xs text-red-600">
                                <ShieldX className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                                {item}
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm">
                            <span className="text-muted-foreground">Refund amount</span>
                            <span className="font-bold text-green-700">{refundPlan.price}</span>
                          </div>
                        </div>
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-2 pt-1">
                      <Button variant="destructive" className="w-full gap-2" onClick={handleRefund}>
                        <RefreshCw className="h-4 w-4" /> Yes, Initiate Refund
                      </Button>
                      <Button variant="ghost" className="w-full" onClick={closeRefundDialog}>
                        Cancel — Keep My Plan
                      </Button>
                    </div>
                  </>
                )}

                {refundStep === "processing" && (
                  <div className="py-6 text-center space-y-4">
                    <div className="flex justify-center">
                      <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    </div>
                    <p className="text-sm font-semibold">Processing your refund…</p>
                    <p className="text-xs text-muted-foreground">Please wait a moment.</p>
                  </div>
                )}

                {refundStep === "done" && (
                  <div className="py-4 text-center space-y-4">
                    <div className="flex justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle2 className="h-8 w-8 text-green-500" />
                      </div>
                    </div>
                    <div>
                      <p className="text-base font-bold">Refund Initiated! ✅</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Your <span className="font-semibold">{refundPlan.tier}</span> plan refund has been initiated. Amount of <span className="font-semibold text-green-700">{refundPlan.price}</span> will be credited to your account within <strong>3–5 business days</strong>.
                      </p>
                    </div>
                    <div className="rounded-xl bg-secondary p-3 text-xs text-left space-y-1">
                      <div className="flex justify-between"><span className="text-muted-foreground">Order ID</span><span className="font-mono font-semibold">{refundPlan.orderId}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Refund Amount</span><span className="font-semibold text-green-700">{refundPlan.price}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Timeline</span><span className="font-semibold">3–5 business days</span></div>
                    </div>
                    <Button className="w-full" onClick={closeRefundDialog}>Done</Button>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}