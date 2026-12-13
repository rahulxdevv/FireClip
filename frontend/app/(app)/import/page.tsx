import { redirect } from "next/navigation";

export default async function ImportRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string }>;
}) {
  const { url } = await searchParams;
  redirect(url ? `/upload?tab=url&url=${encodeURIComponent(url)}` : "/upload?tab=url");
}
