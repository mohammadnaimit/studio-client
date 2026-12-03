import { notFound, redirect } from "next/navigation";
import { EditStudioModal } from "@/components/edit-studio-modal";
import type { Studio } from "@/components/studio-card";
import { getServerAuthHeaders, getServerSession } from "@/lib/server-session";

export default async function EditStudioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getServerSession();
  if (!session) redirect("/sign-in?next=/my-listings");

  const { id } = await params;
  const response = await fetch(`http://localhost:8000/studio/${id}`, {
    cache: "no-store",
    headers: await getServerAuthHeaders(),
  });
  if (response.status === 404) notFound();
  if (!response.ok) {
    throw new Error(`Studio API returned ${response.status}`);
  }

  const studio: Studio = await response.json();
  const ownerEmail = (
    studio.ownerEmail ||
    studio.hostEmail ||
    ""
  ).toLowerCase();
  if (ownerEmail !== session.user.email.toLowerCase()) {
    redirect("/my-listings");
  }

  return (
    <main className="min-h-[70vh] bg-[#f9fafb] px-4 py-12 dark:bg-[#101012]">
      <EditStudioModal studio={studio} defaultOpen />
    </main>
  );
}
