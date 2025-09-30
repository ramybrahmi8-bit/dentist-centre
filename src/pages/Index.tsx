import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookingForm } from "@/components/BookingForm";
import { VerificationModal } from "@/components/VerificationModal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Shield, Clock, CheckCircle } from "lucide-react";
import { createReservation } from "@/lib/reservations";

const Index = () => {
  const navigate = useNavigate();
  const [showVerification, setShowVerification] = useState(false);
  const [bookingData, setBookingData] = useState<any>(null);

  const handleVerificationRequired = (data: any) => {
    setBookingData(data);
    setShowVerification(true);
  };

  const handleVerified = () => {
    setShowVerification(false);
    if (bookingData) {
      try {
        createReservation({
          name: bookingData.name,
          email: bookingData.email,
          phone: bookingData.phone,
          dateISO: bookingData.date?.toISOString?.() ?? new Date().toISOString(),
          time: bookingData.time,
        });
      } catch {}
    }
    navigate("/confirmation", { state: { bookingData } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent" />
        <div className="container mx-auto px-4 py-16 relative">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-tight">
              Votre sourire, notre priorité
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Réservez votre rendez-vous dentaire en ligne en quelques minutes. Soins professionnels avec vérification instantanée par e‑mail et confirmations automatiques.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          <Card className="border-primary/20 hover:border-primary/40 transition-all">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-2">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Réservation facile</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                Formulaire simple pour programmer votre rendez-vous en quelques secondes
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:border-primary/40 transition-all">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-2">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="text-lg">Sécurité vérifiée</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                La vérification par e‑mail protège votre réservation
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:border-primary/40 transition-all">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-2">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Confirmation instantanée</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                Recevez immédiatement une confirmation par e‑mail
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:border-primary/40 transition-all">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-2">
                <CheckCircle className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="text-lg">Notifications automatiques</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                Vous et notre centre recevez des mises à jour automatiques
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Booking Form Section */}
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-xl border-primary/10">
            <CardHeader className="text-center space-y-2">
              <CardTitle className="text-3xl">Réservez votre rendez-vous</CardTitle>
              <CardDescription>
                Remplissez le formulaire et nous vous enverrons un code de vérification pour confirmer votre réservation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <BookingForm onVerificationRequired={handleVerificationRequired} />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 mt-16 border-t">
        <p className="text-center text-sm text-muted-foreground">
          © 2024 Dental Care Clinic. Services dentaires professionnels avec bienveillance.
        </p>
      </footer>

      {/* Verification Modal */}
      {bookingData && (
        <VerificationModal
          open={showVerification}
          email={bookingData.email}
          correctCode={bookingData.verificationCode}
          onVerified={handleVerified}
          onClose={() => setShowVerification(false)}
        />
      )}
    </div>
  );
};

export default Index;
