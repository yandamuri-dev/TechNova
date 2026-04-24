import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { ArrowLeft, Lock, CheckCircle2, Award, Smartphone, Building2, CreditCard, Wallet } from "lucide-react";
import { useState } from "react";
import { useRole, type PartnerTier } from "@/lib/role-context";
import { PHONEPE_LOGO, PAYTM_LOGO, GPAY_LOGO } from "@/lib/payment-logos";

export const Route = createFileRoute("/partner-payment")({
  validateSearch: (s: Record<string, unknown>) => ({
    plan: (s.plan as string) ?? "Gold",
    price: (s.price as string) ?? "$50,000",
  }),
  head: () => ({ meta: [{ title: "Payment — TechNova Partner" }] }),
  component: PartnerPaymentPage,
});

const planMeta: Record<string, { color: string; tagline: string }> = {
  Silver:   { color: "from-slate-300 to-slate-500",   tagline: "Grow with TechNova" },
  Gold:     { color: "from-amber-300 to-amber-600",   tagline: "Accelerate your business" },
  Platinum: { color: "from-purple-400 to-indigo-600", tagline: "Elite partner status" },
};

type PayMethod = "upi" | "phonepe" | "gpay" | "paytm" | "netbanking" | "card" | "wallet";


const banks = [
  { name: "State Bank of India",   logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/SBI-logo.svg/120px-SBI-logo.svg.png" },
  { name: "HDFC Bank",             logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/HDFC_Bank_Logo.svg/120px-HDFC_Bank_Logo.svg.png" },
  { name: "ICICI Bank",            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/ICICI_Bank_Logo.svg/120px-ICICI_Bank_Logo.svg.png" },
  { name: "Axis Bank",             logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Axis_Bank_logo.svg/120px-Axis_Bank_logo.svg.png" },
  { name: "Kotak Mahindra Bank",   logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Kotak_mahindra_bank_logo.svg/120px-Kotak_mahindra_bank_logo.svg.png" },
  { name: "Punjab National Bank",  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/PNB-logo.svg/120px-PNB-logo.svg.png" },
  { name: "Bank of Baroda",        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Bank_of_Baroda.svg/120px-Bank_of_Baroda.svg.png" },
  { name: "Yes Bank",              logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Yes_Bank_Logo.svg/120px-Yes_Bank_Logo.svg.png" },
  { name: "Canara Bank",           logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Canara_Bank_Logo.svg/120px-Canara_Bank_Logo.svg.png" },
  { name: "IndusInd Bank",         logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/IndusInd_Bank_Logo.svg/120px-IndusInd_Bank_Logo.svg.png" },
  { name: "Union Bank of India",   logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Union_Bank_of_India_Logo.svg/120px-Union_Bank_of_India_Logo.svg.png" },
  { name: "Bank of India",         logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Bank_of_india.svg/120px-Bank_of_india.svg.png" },
  { name: "Indian Bank",           logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Indian_Bank_Logo.svg/120px-Indian_Bank_Logo.svg.png" },
  { name: "Federal Bank",          logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Federal_Bank_Logo.svg/120px-Federal_Bank_Logo.svg.png" },
  { name: "IDFC First Bank",       logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/IDFC_First_Bank_Logo.svg/120px-IDFC_First_Bank_Logo.svg.png" },
];

// Will be initialized with imported logos inside component — see upiApps below

const wallets = [
  { id: "paytm_w",   label: "Paytm Wallet", color: "bg-[#00B9F1]" },
  { id: "mobikwik",  label: "MobiKwik",     color: "bg-[#FF695A]" },
  { id: "freecharge",label: "FreeCharge",   color: "bg-[#F7A600]" },
  { id: "airtel",    label: "Airtel Money", color: "bg-[#E40000]" },
];

function PartnerPaymentPage() {
  const navigate = useNavigate();
  const { plan, price } = useSearch({ from: "/partner-payment" });
  const { setRole, setTier, addPurchase } = useRole();
  const meta = planMeta[plan] ?? planMeta["Gold"];

  const [method, setMethod] = useState<PayMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [selectedWallet, setSelectedWallet] = useState("");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const formatCard = (v: string) => v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
  const formatExpiry = (v: string) => v.replace(/\D/g,"").slice(0,4).replace(/^(\d{2})(\d)/,"$1/$2");

  const canPay = () => {
    if (method === "upi") return upiId.includes("@");
    if (method === "phonepe" || method === "gpay" || method === "paytm") return upiId.length >= 10;
    if (method === "netbanking") return !!selectedBank;
    if (method === "wallet") return !!selectedWallet;
    if (method === "card") return card.number.length >= 19 && card.expiry.length === 5 && card.cvv.length >= 3 && card.name.length > 2;
    return false;
  };

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      const orderId = `TN-${Date.now().toString(36).toUpperCase()}`;
      addPurchase({
        tier: plan as PartnerTier,
        purchasedAt: new Date().toISOString(),
        price,
        status: "active",
        orderId,
      });
      setRole("Partner");
      setTier(plan as PartnerTier);
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center p-6">
        <Card className="relative overflow-hidden max-w-md w-full p-8 text-center space-y-4">
          <div className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", meta.color)} />
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-9 w-9 text-green-500" />
            </div>
          </div>
          <h2 className="text-2xl font-bold">Welcome, {plan} Partner! 🎉</h2>
          <p className="text-sm text-muted-foreground">
            Your <span className="font-semibold text-foreground">{plan} Partner</span> plan is now active. You have full access to all {plan} features.
          </p>
          <div className={cn("inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold bg-gradient-to-r text-white", meta.color)}>
            <Award className="h-4 w-4" /> {plan} Partner — Active
          </div>
          <div className="pt-2 space-y-2">
            <Button className="w-full" onClick={() => navigate({ to: "/partner-dashboard" })}>
              Go to Partner Dashboard
            </Button>
            <Button variant="ghost" className="w-full text-muted-foreground" onClick={() => navigate({ to: "/" })}>
              Back to Feed
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-5 p-4 sm:p-6">
      <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground" onClick={() => navigate({ to: "/partner-plan" })}>
        <ArrowLeft className="h-4 w-4" /> Back to Plans
      </Button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        {/* Payment methods */}
        <Card className="p-5 space-y-5">
          <div>
            <h2 className="text-xl font-bold">Choose Payment Method</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Secure · Encrypted · RBI Compliant</p>
          </div>

          {/* Method tabs */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { id: "upi",        icon: Smartphone,  label: "UPI" },
              { id: "card",       icon: CreditCard,  label: "Card" },
              { id: "netbanking", icon: Building2,   label: "Net Banking" },
              { id: "wallet",     icon: Wallet,      label: "Wallet" },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setMethod(id as PayMethod)}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-medium transition-all",
                  method === id || (["phonepe","gpay","paytm"].includes(method) && id === "upi")
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                {label}
              </button>
            ))}
          </div>

          <Separator />

          {/* UPI */}
          {method === "upi" && (
            <div className="space-y-4">
              <p className="text-sm font-semibold">Select UPI App or enter UPI ID</p>
              {/* Real logo tiles */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "phonepe", label: "PhonePe", src: PHONEPE_LOGO, bg: "bg-white", border: "border-[#5f259f]/30" },
                  { id: "gpay",    label: "Google Pay", src: GPAY_LOGO,  bg: "bg-white", border: "border-gray-200" },
                  { id: "paytm",   label: "Paytm",   src: PAYTM_LOGO, bg: "bg-white", border: "border-[#00BAF2]/40" },
                ].map((app) => (
                  <button
                    key={app.id}
                    onClick={() => setMethod(app.id as PayMethod)}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all hover:shadow-md",
                      app.border,
                      "hover:border-primary/60 bg-white"
                    )}
                  >
                    <div className="flex h-14 w-full items-center justify-center rounded-lg p-2">
                      <img src={app.src} alt={app.label} className="h-full max-h-10 w-full object-contain" />
                    </div>
                    <span className="text-xs font-medium text-gray-700">{app.label}</span>
                  </button>
                ))}
              </div>
              <Separator />
              <div className="space-y-1.5">
                <Label className="text-xs">Or enter UPI ID directly</Label>
                <Input placeholder="yourname@upi" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="h-9 text-sm" />
                <p className="text-[11px] text-muted-foreground">e.g. mobile@okaxis · name@ybl · user@paytm · number@phonepe</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["@okaxis", "@ybl", "@paytm", "@phonepe", "@oksbi", "@okhdfcbank"].map((suffix) => (
                  <button key={suffix} onClick={() => setUpiId((prev) => prev.split("@")[0] + suffix)}
                    className="rounded-full border border-dashed border-gray-300 bg-gray-50 px-2.5 py-1 text-[11px] text-muted-foreground hover:border-primary hover:text-primary transition">
                    {suffix}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PhonePe */}
          {method === "phonepe" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border-2 border-[#5f259f]/30 p-1.5">
                  <img src={PHONEPE_LOGO} alt="PhonePe" className="h-full w-full object-contain" />
                </div>
                <div><p className="font-semibold">PhonePe</p><p className="text-xs text-muted-foreground">Pay using PhonePe UPI</p></div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Registered Mobile Number</Label>
                <Input placeholder="10-digit mobile number" value={upiId} onChange={(e) => setUpiId(e.target.value.replace(/\D/g,"").slice(0,10))} className="h-9 text-sm" maxLength={10} />
              </div>
            </div>
          )}

          {/* Google Pay */}
          {method === "gpay" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-gray-200 p-1.5">
                  <img src={GPAY_LOGO} alt="Google Pay" className="h-full w-full object-contain" />
                </div>
                <div><p className="font-semibold">Google Pay</p><p className="text-xs text-muted-foreground">Pay using Google Pay UPI</p></div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Registered Mobile Number</Label>
                <Input placeholder="10-digit mobile number" value={upiId} onChange={(e) => setUpiId(e.target.value.replace(/\D/g,"").slice(0,10))} className="h-9 text-sm" maxLength={10} />
              </div>
            </div>
          )}

          {/* Paytm */}
          {method === "paytm" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border-2 border-[#00BAF2]/40 p-1.5">
                  <img src={PAYTM_LOGO} alt="Paytm" className="h-full w-full object-contain" />
                </div>
                <div><p className="font-semibold">Paytm</p><p className="text-xs text-muted-foreground">Pay using Paytm UPI or Wallet</p></div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Paytm Registered Mobile</Label>
                <Input placeholder="10-digit mobile number" value={upiId} onChange={(e) => setUpiId(e.target.value.replace(/\D/g,"").slice(0,10))} className="h-9 text-sm" maxLength={10} />
              </div>
            </div>
          )}

          {/* Card */}
          {method === "card" && (
            <div className="space-y-4">
              <p className="text-sm font-semibold">Debit / Credit Card</p>
              <div className="flex gap-2 mb-1">
                {["VISA","MC","RUPAY","AMEX"].map((b) => (
                  <span key={b} className="rounded border border-border px-2 py-0.5 text-[10px] font-bold text-muted-foreground">{b}</span>
                ))}
              </div>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label className="text-xs">Card Number</Label>
                  <Input placeholder="1234 5678 9012 3456" value={card.number} onChange={(e) => setCard(p=>({...p,number:formatCard(e.target.value)}))} className="h-9 text-sm font-mono" maxLength={19} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Name on Card</Label>
                  <Input placeholder="Full name as on card" value={card.name} onChange={(e) => setCard(p=>({...p,name:e.target.value}))} className="h-9 text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Expiry (MM/YY)</Label>
                    <Input placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard(p=>({...p,expiry:formatExpiry(e.target.value)}))} className="h-9 text-sm font-mono" maxLength={5} />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">CVV</Label>
                    <Input placeholder="•••" type="password" value={card.cvv} onChange={(e) => setCard(p=>({...p,cvv:e.target.value.replace(/\D/g,"").slice(0,4)}))} className="h-9 text-sm font-mono" maxLength={4} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Net Banking */}
          {method === "netbanking" && (
            <div className="space-y-3">
              <p className="text-sm font-semibold">Select Your Bank</p>
              <div className="grid grid-cols-3 gap-2 max-h-72 overflow-y-auto pr-1">
                {banks.map((b) => (
                  <button
                    key={b.name}
                    onClick={() => setSelectedBank(b.name)}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-all",
                      selectedBank === b.name
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border hover:border-primary/50 hover:shadow-sm"
                    )}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-gray-100 p-1">
                      <img
                        src={b.logo}
                        alt={b.name}
                        className="h-full w-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-medium leading-tight text-center">{b.name}</span>
                    {selectedBank === b.name && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                    )}
                  </button>
                ))}
              </div>
              {selectedBank && (
                <div className="rounded-lg bg-primary/5 border border-primary/20 px-3 py-2 text-xs text-primary font-medium">
                  ✓ Selected: {selectedBank}
                </div>
              )}
            </div>
          )}

          {/* Wallet */}
          {method === "wallet" && (
            <div className="space-y-3">
              <p className="text-sm font-semibold">Select Wallet</p>
              <div className="grid grid-cols-2 gap-3">
                {wallets.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setSelectedWallet(w.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border-2 p-3 transition-all text-left",
                      selectedWallet === w.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                    )}
                  >
                    <div className={cn("h-8 w-8 rounded-lg flex items-center justify-center text-white text-xs font-bold", w.color)}>
                      {w.label[0]}
                    </div>
                    <span className="text-sm font-medium">{w.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <Button className="w-full gap-2 mt-2" size="lg" disabled={!canPay() || loading} onClick={handlePay}>
            <Lock className="h-4 w-4" />
            {loading ? "Processing Payment…" : `Pay & Activate ${plan} — ${price}/yr`}
          </Button>
          <p className="text-center text-[11px] text-muted-foreground flex items-center justify-center gap-1">
            <Lock className="h-3 w-3" /> 256-bit SSL · RBI compliant · Instant activation after payment
          </p>
        </Card>

        {/* Order summary */}
        <div className="space-y-4">
          <Card className="relative overflow-hidden p-5 space-y-4">
            <div className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", meta.color)} />
            <div className="mt-1">
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-3">Order Summary</p>
              <div className="flex items-center gap-3">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br text-white", meta.color)}>
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold">{plan} Partner Plan</p>
                  <p className="text-xs text-muted-foreground">{meta.tagline}</p>
                </div>
              </div>
            </div>
            <Separator />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Plan</span><span className="font-medium">{plan}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Revenue commitment</span><span className="font-medium">{price}/yr</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Application fee</span><span className="font-medium text-green-600">Free</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">GST</span><span className="font-medium">₹0</span></div>
            </div>
            <Separator />
            <div className="flex justify-between text-sm font-bold"><span>Due today</span><span>$0.00</span></div>
            <p className="text-[11px] text-muted-foreground">Access unlocked instantly after successful payment.</p>
          </Card>

          <Card className="p-4 space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Accepted Payments</p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "PhonePe", bg: "bg-[#5f259f]", text: "text-white" },
                { label: "GPay",    bg: "bg-white border border-gray-300", text: "text-gray-700" },
                { label: "Paytm",   bg: "bg-[#00B9F1]", text: "text-white" },
                { label: "UPI",     bg: "bg-green-600", text: "text-white" },
                { label: "VISA",    bg: "bg-blue-700",  text: "text-white" },
                { label: "MC",      bg: "bg-red-600",   text: "text-white" },
                { label: "RuPay",   bg: "bg-orange-600",text: "text-white" },
                { label: "AMEX",    bg: "bg-blue-500",  text: "text-white" },
                { label: "NetBank", bg: "bg-slate-700", text: "text-white" },
              ].map((p) => (
                <span key={p.label} className={cn("rounded-md px-2 py-0.5 text-[10px] font-bold", p.bg, p.text)}>{p.label}</span>
              ))}
            </div>
          </Card>

          <Card className="p-4 space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">What you get</p>
            {[
              plan === "Platinum" ? "Senior account manager" : plan === "Gold" ? "Dedicated account manager" : "Self-service support",
              plan === "Silver" ? "5% incentive bonus" : plan === "Gold" ? "10% incentive bonus" : "15%+ incentive bonus",
              plan === "Platinum" ? "Monthly business reviews" : plan === "Gold" ? "Quarterly reviews" : "Annual review",
              "Partner badge & directory listing",
              "TechNova certification access",
            ].map((f) => (
              <div key={f} className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-500" />
                <span>{f}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}