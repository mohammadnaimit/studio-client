import { ExternalLink, FileText, MapPin, Pencil, Plus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import DeleteStudioDialog from "@/components/delete-studio-dialog";
import type { Studio } from "@/components/studio-card";
import { getServerAuthHeaders, getServerSession } from "@/lib/server-session";

// ব্যাকএন্ড থেকে প্রতিবার ফ্রেশ ডাটা — প্রিরেন্ডার নয়
export const instant = false;

const thClass =
  "px-6 py-4 text-left text-xs font-bold tracking-wider text-muted-foreground uppercase";

const MyStudioListing = async () => {
  const session = await getServerSession();
  if (!session) redirect("/sign-in?next=/my-listings");

  const email = session.user.email.toLowerCase();
  const res = await fetch(
    `http://localhost:8000/studios?ownerEmail=${encodeURIComponent(email)}`,
    { cache: "no-store", headers: await getServerAuthHeaders() },
  );
  if (!res.ok) throw new Error(`Studio API returned ${res.status}`);
  const data = await res.json();

  const studios: Studio[] = Array.isArray(data)
    ? data.filter(
        (studio: Studio) =>
          (studio.ownerEmail || studio.hostEmail || "").toLowerCase() === email,
      )
    : [];

  return (
    <div className="min-h-screen bg-[#f9fafb] py-12 dark:bg-[#101012]">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#7c3aed]/10 px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-[#7c3aed] uppercase dark:bg-[#7c3aed]/20 dark:text-[#a78bfa]">
              <FileText className="size-3.5" />
              Host Workspace Manager
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              My Studio Listings
            </h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Manage your published creative production spaces, rates, and
              listings
            </p>
          </div>

          <Link
            href="/add-studio"
            className="flex items-center gap-2 rounded-xl bg-[#7c3aed] px-5 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#6d28d9]"
          >
            <Plus className="size-4" />
            Add New Studio
          </Link>
        </div>

        {/* Table */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm dark:bg-[#161618]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className={thClass}>Studio Space</th>
                  <th className={thClass}>Category</th>
                  <th className={thClass}>Hourly Rate</th>
                  <th className={thClass}>Deposit</th>
                  <th className={thClass}>Capacity</th>
                  <th className={`${thClass} text-right`}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {studios.length > 0 ? (
                  studios.map((studio) => (
                    <tr
                      key={studio._id}
                      className="border-b border-border last:border-0 transition-colors hover:bg-[#f9fafb] dark:hover:bg-[#101012]"
                    >
                      {/* Studio Space */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                            {studio.imageUrl ? (
                              // biome-ignore lint/performance/noImgElement: dynamic backend URL
                              <img
                                src={studio.imageUrl}
                                alt={studio.title || "Studio"}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center">
                                <FileText className="size-5 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-bold text-foreground">
                              {studio.title || "Untitled Studio"}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 truncate text-sm text-muted-foreground">
                              <MapPin className="size-3.5 shrink-0 text-[#7c3aed]" />
                              {studio.location || "Location not specified"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-[#f9fafb] px-3 py-1 text-xs font-semibold text-foreground ring-1 ring-border dark:bg-[#101012]">
                          {studio.category || "—"}
                        </span>
                      </td>

                      {/* Hourly Rate */}
                      <td className="px-6 py-4 font-bold text-[#7c3aed]">
                        ${studio.hourlyRate ?? 0}/hr
                      </td>

                      {/* Deposit */}
                      <td className="px-6 py-4 text-foreground">
                        ${studio.securityDeposit ?? 0}
                      </td>

                      {/* Capacity */}
                      <td className="px-6 py-4 text-foreground">
                        {studio.capacity ?? 0} people
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/studios/${studio._id}`}
                            aria-label="View listing"
                            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-[#f9fafb] hover:text-[#7c3aed] dark:hover:bg-[#101012]"
                          >
                            <ExternalLink className="size-4" />
                          </Link>
                          <Link
                            href={`/studios/edit/${studio._id}`}
                            aria-label="Edit listing"
                            className="rounded-lg p-2 text-sky-600 transition-colors hover:bg-sky-50 dark:text-sky-400 dark:hover:bg-sky-500/10"
                          >
                            <span className="sr-only">Edit listing</span>
                            <Pencil className="size-4" />
                          </Link>
                          <DeleteStudioDialog studio={studio} />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-14 text-center text-sm text-muted-foreground"
                    >
                      No studios yet — click “Add New Studio” to publish your
                      first listing.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyStudioListing;
