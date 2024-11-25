import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

const premiumPackages = [
  { days: 7, price: 200 },
  { days: 30, price: 300 },
  { days: 60, price: 1000 },
];

interface PremiumUpgradeProps {
  listingId: number;
}

const PremiumUpgrade = ({ listingId }: PremiumUpgradeProps) => {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [screenshot, setScreenshot] = useState<File | null>(null);

  const { mutate } = useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await fetch("/api/premium-payments", {
        method: "POST",
        body: formData,
      });
      return res.json();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPackage || !screenshot) return;

    const formData = new FormData();
    formData.append("listingId", listingId.toString());
    formData.append("duration", premiumPackages[selectedPackage].days.toString());
    formData.append("amount", premiumPackages[selectedPackage].price.toString());
    formData.append("screenshot", screenshot);

    mutate(formData);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Upgrade to Premium</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upgrade to Premium</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-3 gap-4">
            {premiumPackages.map((pkg, idx) => (
              <Card
                key={pkg.days}
                className={`p-4 cursor-pointer text-center ${
                  selectedPackage === idx ? "border-primary" : ""
                }`}
                onClick={() => setSelectedPackage(idx)}
              >
                <div className="font-bold">{pkg.days} days</div>
                <div className="text-sm text-muted-foreground">
                  {pkg.price} Birr
                </div>
              </Card>
            ))}
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">Payment Instructions</h4>
            <p className="text-sm text-muted-foreground">
              Send payment to:
              <br />
              CBE Bank: 1000262655192 (Ahmed Seid Ahmed)
              <br />
              Tele Birr: 0916260470
            </p>
          </div>

          <div>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => setScreenshot(e.target.files?.[0] || null)}
            />
          </div>

          <Button onClick={handleSubmit}>Submit Payment</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PremiumUpgrade;
