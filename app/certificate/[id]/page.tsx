import { CertificateView } from "@/components/certificate-view";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return {
    title: `Certificate ${id}`,
    description:
      "Verified KaarigarKavach authenticity certificate with QR provenance.",
  };
}

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CertificateView id={id} />;
}
