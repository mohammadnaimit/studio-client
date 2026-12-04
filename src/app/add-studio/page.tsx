"use client";

import {
  ArrowRight,
  DollarSign,
  Image,
  LayoutDashboard,
  Lock,
  Mail,
  MapPin,
  User,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { StudioImageUpload } from "@/components/shared/studio-image-upload";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

const categories = [
  "Photo Studio",
  "Sound Stage",
  "Podcast Room",
  "Music Suite",
  "Art Workshop",
];

const amenities = [
  { name: "Cyclorama Wall" },
  { name: "4K DMX Lighting Grid" },
  { name: "Soundproof Vocal Booth" },
  { name: "Acoustic Treatment Slat Walls" },
  { name: "Neve / SSL Preamps" },
  { name: "Shure SM7B Multi-Mic Setup" },
  { name: "Drive-In Loading Bay" },
  { name: "Hair & Makeup Vanity Station" },
  { name: "Client Lounge with Espresso Bar", checked: true },
  { name: "High-Speed Gigabit WiFi", checked: true },
  { name: "Green Screen / Blue Screen Drops" },
  { name: "Heavy Rigging Trusses (2-Ton)" },
  { name: "Electric Ceramic Kiln & Wheels" },
  { name: "Industrial Screen Printing Press" },
];

const inputClass = "h-11 bg-background pl-9 md:text-sm dark:bg-input/30";
const labelClass = "text-sm font-semibold text-foreground";
const starClass = "text-[#7c3aed] dark:text-[#a78bfa]";
const iconClass =
  "pointer-events-none absolute top-1/2 left-3 flex -translate-y-1/2 text-muted-foreground";

export default function AddStudioPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(() =>
    amenities
      .filter((amenity) => amenity.checked)
      .map((amenity) => amenity.name),
  );
  const [loadingSession, setLoadingSession] = useState(true);
  const [host, setHost] = useState<{ name: string; email: string } | null>(
    null,
  );

  useEffect(() => {
    let active = true;
    authClient
      .getSession()
      .then(({ data, error }) => {
        if (error) throw new Error(error.message);
        if (!data?.user) {
          router.replace("/sign-in?next=/add-studio");
          return;
        }
        if (active) {
          setHost({ name: data.user.name, email: data.user.email });
          setLoadingSession(false);
        }
      })
      .catch((error: unknown) => {
        toast.add({
          type: "error",
          title: "Could not verify your account",
          description:
            error instanceof Error ? error.message : "Please sign in again.",
        });
        router.replace("/sign-in?next=/add-studio");
      });

    return () => {
      active = false;
    };
  }, [router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!host) return;
    if (imageUploading) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const openingTime = String(formData.get("openingTime") || "");
    const closingTime = String(formData.get("closingTime") || "");
    if (openingTime >= closingTime) {
      toast.add({
        type: "error",
        title: "Invalid studio hours",
        description: "Closing time must be later than opening time.",
      });
      return;
    }
    setSaving(true);

    const data = {
      ...Object.fromEntries(formData.entries()),
      capacity: Number(formData.get("capacity")),
      hourlyRate: Number(formData.get("hourlyRate")),
      securityDeposit: Number(formData.get("securityDeposit")),
      amenities: formData.getAll("amenities"),
      hostName: host.name,
      hostEmail: host.email,
      ownerEmail: host.email,
    };

    try {
      const response = await fetch("http://localhost:8000/add-studio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const details = await response.text();
        throw new Error(
          details || `Backend returned status ${response.status}.`,
        );
      }

      toast.add({
        type: "success",
        title: "Studio listing published!",
        description:
          "Your creative workspace is now live and discoverable by creators.",
      });
      form.reset();
      setImageUrl("");
      setSelectedAmenities(
        amenities
          .filter((amenity) => amenity.checked)
          .map((amenity) => amenity.name),
      );
      router.push("/my-studio-listings");
    } catch (error) {
      console.error(error);
      toast.add({
        type: "error",
        title: "Could not publish the studio",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong while saving your listing.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loadingSession) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="animate-pulse text-sm font-semibold text-[#7c3aed]">
          Checking your StudioSpace account...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9fafb] py-10 dark:bg-[#101012] sm:py-14">
      <div className="mx-auto w-full max-w-4xl px-4">
        <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-10 dark:bg-card">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f3e8ff] px-3 py-1.5 text-[11px] font-bold tracking-wide text-[#7c3aed] uppercase dark:bg-[#7c3aed]/15 dark:text-[#a78bfa]">
              <LayoutDashboard className="size-3.5" />
              Host Dashboard (Private Route)
            </span>
            <Lock className="mt-1.5 size-4 shrink-0 text-muted-foreground/50" />
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            List Your Creative Workspace
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Share your photography cyc wall, recording room, podcast setup, or
            film stage with creators
          </p>

          <div className="my-8 h-px bg-border" />

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className={labelClass}>
                Studio Title / Space Name <span className={starClass}>*</span>
              </Label>
              <div className="relative">
                <span className={iconClass}>
                  <Image className="size-4" />
                </span>
                <Input
                  id="title"
                  name="title"
                  required
                  className={inputClass}
                  placeholder="e.g. Apex 4K Multi-Cam Podcast Studio & Cinema Stage"
                />
              </div>
            </div>

            {/* Category + capacity */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category" className={labelClass}>
                  Studio Discipline / Category{" "}
                  <span className={starClass}>*</span>
                </Label>
                <Select
                  name="category"
                  items={categories.map((category) => ({
                    label: category,
                    value: category,
                  }))}
                >
                  <SelectTrigger
                    id="category"
                    className="h-11 w-full bg-background dark:bg-input/30"
                  >
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity" className={labelClass}>
                  Max Creator Capacity <span className={starClass}>*</span>
                </Label>
                <div className="relative">
                  <span className={iconClass}>
                    <Users className="size-4" />
                  </span>
                  <Input
                    id="capacity"
                    name="capacity"
                    required
                    type="number"
                    min={1}
                    defaultValue={10}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Rates */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="hourlyRate" className={labelClass}>
                  Hourly Rate ($ USD) <span className={starClass}>*</span>
                </Label>
                <div className="relative">
                  <span className={iconClass}>
                    <DollarSign className="size-4" />
                  </span>
                  <Input
                    id="hourlyRate"
                    name="hourlyRate"
                    required
                    type="number"
                    min={0}
                    defaultValue={95}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="securityDeposit" className={labelClass}>
                  Refundable Security Deposit ($ USD)
                </Label>
                <div className="relative">
                  <span className={iconClass}>
                    <DollarSign className="size-4" />
                  </span>
                  <Input
                    id="securityDeposit"
                    name="securityDeposit"
                    type="number"
                    min={0}
                    defaultValue={100}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location" className={labelClass}>
                Location / Full Address <span className={starClass}>*</span>
              </Label>
              <div className="relative">
                <span className={iconClass}>
                  <MapPin className="size-4" />
                </span>
                <Input
                  id="location"
                  name="location"
                  required
                  className={inputClass}
                  placeholder="e.g. 520 W 28th St, Chelsea Arts District, New York, NY"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="openingTime" className={labelClass}>
                  Opening Time <span className={starClass}>*</span>
                </Label>
                <Input
                  id="openingTime"
                  name="openingTime"
                  type="time"
                  required
                  defaultValue="09:00"
                  className="h-11 bg-background dark:bg-input/30 dark:[color-scheme:dark]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="closingTime" className={labelClass}>
                  Closing Time <span className={starClass}>*</span>
                </Label>
                <Input
                  id="closingTime"
                  name="closingTime"
                  type="time"
                  required
                  defaultValue="18:00"
                  className="h-11 bg-background dark:bg-input/30 dark:[color-scheme:dark]"
                />
              </div>
              <p className="text-sm text-muted-foreground sm:col-span-2">
                Bookable times are offered in one-hour slots within these hours.
              </p>
            </div>

            {/* Studio image */}
            <div className="space-y-2">
              <Label className={labelClass}>Studio Image</Label>
              <StudioImageUpload
                id="imageUrl"
                value={imageUrl}
                onChange={setImageUrl}
                onUploadingChange={setImageUploading}
              />
            </div>

            {/* Amenities */}
            <div className="space-y-2">
              <Label className={labelClass}>
                Included Amenities & Production Gear
              </Label>
              <div className="grid gap-x-8 gap-y-3 rounded-xl border border-border bg-[#fcfcfd] p-5 sm:grid-cols-2 dark:bg-input/20">
                {amenities.map((amenity) => (
                  // biome-ignore lint/a11y/noLabelWithoutControl: Base UI Checkbox renders its native input inside this label
                  <label
                    key={amenity.name}
                    className="flex cursor-pointer items-center gap-3 text-sm text-foreground select-none"
                  >
                    <Checkbox
                      name="amenities"
                      value={amenity.name}
                      checked={selectedAmenities.includes(amenity.name)}
                      onCheckedChange={(checked) => {
                        setSelectedAmenities((current) =>
                          checked
                            ? [...current, amenity.name]
                            : current.filter((name) => name !== amenity.name),
                        );
                      }}
                      className="size-4"
                    />
                    {amenity.name}
                  </label>
                ))}
              </div>
            </div>

            {/* Overview */}
            <div className="space-y-2">
              <Label htmlFor="overview" className={labelClass}>
                Detailed Studio Overview & Equipment Specifications{" "}
                <span className={starClass}>*</span>
              </Label>
              <Textarea
                id="overview"
                name="overview"
                required
                rows={5}
                placeholder="Describe your space, gear list, house rules, access instructions…"
                className="bg-background text-sm dark:bg-input/30"
              />
            </div>

            {/* Read-only host identification */}
            <div className="rounded-xl border border-[#eadcff] bg-[#f8f4ff] p-5 dark:border-[#7c3aed]/40 dark:bg-[#7c3aed]/10">
              <p className="text-[11px] font-bold tracking-wide text-[#7c3aed] uppercase dark:text-[#a78bfa]">
                Read-only host identification
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-10 gap-y-3 text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <User className="size-4" />
                  Host Name:{" "}
                  <span className="rounded bg-[#7c3aed]/15 px-1.5 py-0.5 font-semibold text-[#7c3aed] dark:bg-[#7c3aed]/25 dark:text-[#c4b5fd]">
                    {host?.name}
                  </span>
                </span>
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="size-4" />
                  Host Email:{" "}
                  <span className="font-medium text-foreground">
                    {host?.email}
                  </span>
                </span>
              </div>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={saving || imageUploading}
              className="h-12 w-full gap-2 rounded-xl bg-[#7c3aed] text-sm font-bold text-white shadow-lg shadow-[#7c3aed]/30 hover:bg-[#6d28d9]"
            >
              {imageUploading
                ? "Uploading image..."
                : saving
                  ? "Publishing..."
                  : "Publish Studio Listing"}
              <ArrowRight className="size-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
