// app/success/page.tsx
import { redirect } from "next/navigation";
import ConfettiExplosion from "react-confetti-explosion";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: { payment_intent?: string };
}) {
  const payment_intent = searchParams.payment_intent;

  // Confirm payment on the server
  if (payment_intent) {
    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/confirm/${payment_intent}`,
        {
          method: "PUT",
        }
      );
    } catch (err) {
      console.error("Payment confirmation failed", err);
    }
  }

  // Auto-redirect after 5 seconds (done client-side)
  // This is where we inject JS to redirect
  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-15rem)] flex items-center justify-center text-center text-2xl text-green-700 relative">
      <p className="max-w-[600px]">
        Payment successful. You are being redirected to the orders page. Please
        do not close the page.
      </p>
      <ConfettiExplosion className="absolute m-auto" />

      {/* Script tag to handle redirect after 5 seconds */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            setTimeout(() => {
              window.location.href = "/orders";
            }, 3000);
          `,
        }}
      />
    </div>
  );
}
