import Script from "next/script";

/** Formulario incrustado de HubSpot (mismo embed que la landing original). */
export function HubSpotForm() {
  return (
    <>
      <Script src="https://js.hsforms.net/forms/embed/50243803.js" strategy="afterInteractive" />
      <div
        className="hs-form-frame w-full"
        data-region="na1"
        data-form-id="9bc84c68-89e3-453a-95d0-59314dc44bbd"
        data-portal-id="50243803"
      />
    </>
  );
}
