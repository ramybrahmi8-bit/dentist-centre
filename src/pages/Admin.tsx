import { useEffect, useState } from "react";
import { listReservations, validateReservation, ReservationRecord } from "@/lib/reservations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Admin() {
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);

  const refresh = () => setReservations(listReservations());

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Administration — Réservations</CardTitle>
          </CardHeader>
          <CardContent>
            {reservations.length === 0 ? (
              <p className="text-sm text-muted-foreground">Aucune réservation pour le moment.</p>
            ) : (
              <div className="space-y-4">
                {reservations.map((r) => (
                  <div key={r.id} className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 border rounded-md p-3">
                    <div className="text-sm">
                      <div className="font-medium">{r.name} — {r.email} — {r.phone}</div>
                      <div className="text-muted-foreground">{new Date(r.dateISO).toLocaleDateString()} • {r.time}</div>
                      <div className="text-muted-foreground">Statut : {r.status === "validated" ? "Validée" : "En attente"}</div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant={r.status === "validated" ? "secondary" : "default"}
                        disabled={r.status === "validated"}
                        onClick={() => {
                          validateReservation(r.id);
                          refresh();
                        }}
                      >
                        Valider
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


