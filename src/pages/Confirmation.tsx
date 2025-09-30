import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Calendar, Clock, Mail, Phone, User } from "lucide-react";
import { format } from "date-fns";

export default function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;

  if (!bookingData) {
    navigate("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full shadow-lg">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="text-3xl">Rendez-vous confirmé !</CardTitle>
          <CardDescription className="text-base">
            Votre rendez-vous dentaire a été réservé avec succès. Nous avons envoyé des e‑mails de confirmation à vous et à notre centre.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="bg-secondary/50 rounded-lg p-6 space-y-4">
            <h3 className="font-semibold text-lg mb-4">Détails du rendez-vous</h3>
            
            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Nom du patient</p>
                <p className="font-medium">{bookingData.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">E‑mail</p>
                <p className="font-medium">{bookingData.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Téléphone</p>
                <p className="font-medium">{bookingData.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-medium">{format(new Date(bookingData.date), "PPPP")}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Heure</p>
                <p className="font-medium">{bookingData.time}</p>
              </div>
            </div>
          </div>

          <div className="bg-accent/10 rounded-lg p-4 border border-accent/20">
            <p className="text-sm text-center">
              Merci d'arriver 10 minutes en avance pour compléter les formalités. 
              En cas d'empêchement, merci de nous prévenir au moins 24 heures à l'avance.
            </p>
          </div>

          <Button
            onClick={() => navigate("/")}
            className="w-full"
            size="lg"
          >
            Retour à l'accueil
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
