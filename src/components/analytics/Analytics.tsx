import Script from "next/script";
import { TrackClicks } from "./TrackClicks";

// Measurement is opt-in. With none of these set, no third-party script loads.
//   NEXT_PUBLIC_GA_ID                  Google Analytics 4, e.g. G-XXXXXXXXXX
//   NEXT_PUBLIC_GOOGLE_ADS_ID          Google Ads, e.g. AW-123456789
//   NEXT_PUBLIC_GOOGLE_ADS_CONVERSION  Ads conversion, e.g. AW-123456789/AbCdEfGh
const TAG_ID = /^(G|AW)-[A-Z0-9]+$/;
const CONVERSION = /^AW-\d+\/[\w-]+$/;

const valid = (value: string | undefined, pattern: RegExp) =>
  value && pattern.test(value) ? value : undefined;

export function Analytics() {
  const ids = [
    valid(process.env.NEXT_PUBLIC_GA_ID, TAG_ID),
    valid(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, TAG_ID),
  ].filter((id): id is string => Boolean(id));
  if (ids.length === 0) return null;

  const conversion = valid(process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION, CONVERSION);
  const config = ids.map((id) => `gtag('config','${id}');`).join("");

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ids[0]}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${config}`}
      </Script>
      <TrackClicks conversion={conversion} />
    </>
  );
}
