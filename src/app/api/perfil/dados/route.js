import { getSession } from "@/lib/session";
import { findUserById } from "@/services/users";
import { listMyDevices } from "@/services/devices";
import { listMyReservations, listReservationsForOwner } from "@/services/reservations";

export async function GET() {
  const session = await getSession();
  if (!session) return Response.json({ message: "Autenticação necessária." }, { status: 401, headers: { "Cache-Control": "no-store" } });
  const user = await findUserById(session.userId);
  if (!user || !user.is_active) return Response.json({ message: "Conta indisponível." }, { status: 403, headers: { "Cache-Control": "no-store" } });
  const [products, reservations, receivedReservations] = await Promise.all([
    listMyDevices(user.id), listMyReservations(user.id), listReservationsForOwner(user.id),
  ]);
  const { id, name, email, role, points, created_at, address_street, address_number,
    address_complement, address_city, address_state, address_zipcode } = user;
  return Response.json(
    { exportedAt: new Date().toISOString(), profile: { id, name, email, role, points, created_at, address_street, address_number, address_complement, address_city, address_state, address_zipcode }, products, reservations, receivedReservations },
    { headers: { "Cache-Control": "private, no-store", "Content-Disposition": 'attachment; filename="reciclatech-meus-dados.json"' } }
  );
}
