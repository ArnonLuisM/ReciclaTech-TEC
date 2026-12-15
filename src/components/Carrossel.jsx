import CarrosselClient from "@/components/CarrosselClient";
import { listAvailableDevices } from "@/services/devices";
import { connection } from "next/server";

export default async function Carrossel() {
  await connection();
  const products = await listAvailableDevices();
  return <CarrosselClient products={products.slice(0, 12)} />;
}
