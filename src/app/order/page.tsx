import type { Metadata } from "next";
import { FollowTheOrder } from "@/components/order/FollowTheOrder";

export const metadata: Metadata = {
  title: "Follow the Order — Rikaz Amjad",
  description: "Place an order and scroll to deliver it through the systems I build.",
  robots: { index: false }, // prototype route
};

export default function OrderPage() {
  return <FollowTheOrder />;
}
