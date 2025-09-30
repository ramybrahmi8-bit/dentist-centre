import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { toast } from "sonner";

interface VerificationModalProps {
  open: boolean;
  email: string;
  correctCode: string;
  onVerified: () => void;
  onClose: () => void;
}

export const VerificationModal = ({
  open,
  email,
  correctCode,
  onVerified,
  onClose,
}: VerificationModalProps) => {
  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async () => {
    setIsVerifying(true);
    
    // Simulate verification delay
    setTimeout(() => {
      if (code === correctCode) {
        toast.success("E‑mail vérifié avec succès !");
        onVerified();
      } else {
        toast.error("Code de vérification invalide. Veuillez réessayer.");
      }
      setIsVerifying(false);
    }, 500);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Vérifiez votre e‑mail</DialogTitle>
          <DialogDescription>
            Nous avons envoyé un code de vérification à 6 chiffres à <strong>{email}</strong>
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col items-center space-y-6 py-6">
          <InputOTP
            maxLength={6}
            value={code}
            onChange={setCode}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>

          <Button
            onClick={handleVerify}
            disabled={code.length !== 6 || isVerifying}
            className="w-full"
          >
            {isVerifying ? "Vérification..." : "Vérifier et confirmer"}
          </Button>

          <p className="text-sm text-muted-foreground text-center">
            Vous n'avez pas reçu le code ?{" "}
            <button
              type="button"
              className="text-primary hover:underline"
              onClick={() => toast.success("Nouveau code envoyé !")}
            >
              Renvoyer
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
