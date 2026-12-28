export interface PaymentConfig {
  simulated: boolean;
  depositPercentage: number;
  reservationTtlSeconds: number;
  supportedOperators: string[];
}

export const getPaymentConfig = (): PaymentConfig => ({
  simulated: process.env.PAIEMENT_SIMULE === "1" || process.env.SIMULATE_PAYMENT === "true",
  depositPercentage: 0.3, // 30%
  reservationTtlSeconds: parseInt(process.env.RESERVATION_TTL_SECONDS ?? "900", 10), // 15 mins
  supportedOperators: ["mixx", "flooz"],
});
