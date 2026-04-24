import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Award, ArrowLeft, Zap, Shield, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/partner-plan")({
  head: () => ({ meta: [{ title: "Choose Your Plan — TechNova" }] }),
  component: PartnerPlanPage,
});

const plans = [
  {
    name: "Silver",
    price: "$10,000",
    period: "/ year min. revenue",
    description: "Perfect for growing businesses entering the TechNova ecosystem.",
    color: "from-slate-300 to-slate-500",
    badgeClass: "bg-slate-100 text-slate-700",
    btnVariant: "outline" as const,
    icon: Shield,
    features: [
      "Self-service support portal",
      "Basic co-marketing support",
      "5% incentive bonus",
      "Annual business review",
      "Partner badge & listing",
      "Access to partner resources",
    ],
  },
  {
    name: "Gold",
    price: "$50,000",
    period: "/ year min. revenue",
    description: "For established partners ready to accelerate growth with TechNova.",
    color: "from-amber-300 to-amber-600",
    badgeClass: "bg-amber-100 text-amber-700",
    btnVariant: "default" as const,
    popular: true,
    icon: Star,
    features: [
      "Dedicated account manager",
      "Standard co-marketing support",
      "10% incentive bonus",
      "Quarterly business review",
      "Gold partner badge & listing",
      "Priority technical support",
      "Joint go-to-market planning",
    ],
  },
  {
    name: "Platinum",
    price: "$200,000",
    period: "/ year min. revenue",
    description: "Elite tier for top-performing partners with premium benefits.",
    color: "from-purple-400 to-indigo-600",
    badgeClass: "bg-purple-100 text-purple-700",
    btnVariant: "outline" as const,
    icon: Zap,
    features: [
      "Senior dedicated account manager",
      "Premium co-marketing support",
      "15%+ incentive bonus",
      "Monthly business review",
      "Platinum badge & featured listing",
      "24/7 priority support",
      "Executive briefing access",
      "Custom joint marketing funds",
    ],
  },
];

function PartnerPlanPage() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-muted-foreground"
          onClick={() => navigate({ to: "/partner-program" })}
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
      </div>

      <PageHeader
        title="Choose Your Partner Plan"
        description="Select the tier that best fits your business. You can upgrade at any time."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <Card
              key={plan.name}
              className="relative overflow-hidden p-6 flex flex-col transition-shadow hover:shadow-lg"
            >
              {/* Top gradient bar */}
              <div className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", plan.color)} />

              {plan.popular && (
                <div className="absolute right-4 top-4">
                  <Badge className="bg-accent text-accent-foreground text-[10px]">Most Popular</Badge>
                </div>
              )}

              {/* Header */}
              <div className="mt-2 flex items-center gap-2">
                <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br text-white", plan.color)}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <span className={cn("text-[11px] font-semibold rounded-full px-2 py-0.5", plan.badgeClass)}>
                    Partner
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-foreground">{plan.price}</span>
                <span className="ml-1 text-xs text-muted-foreground">{plan.period}</span>
              </div>

              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{plan.description}</p>

              {/* Features */}
              <ul className="mt-5 flex-1 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                className="mt-6 w-full"
                variant="outline"
                onClick={() =>
                  navigate({
                    to: "/partner-payment",
                    search: { plan: plan.name, price: plan.price },
                  })
                }
              >
                Apply for {plan.name}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Comparison note */}
      <p className="text-center text-xs text-muted-foreground">
        All plans include access to the TechNova partner portal, certifications, and community.
        <br />
        Revenue commitments are calculated on a rolling 12-month basis.
      </p>
    </div>
  );
}