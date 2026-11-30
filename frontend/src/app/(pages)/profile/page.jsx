"use client";

import { useAuthStore } from "@/app/store/useAuthStore";
import formatDateDDMMYY from "@/app/components/constants/formatDateDDMMYY";
import { BadgeCheck, Camera, CircleUserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function ProfilePage() {
  const router = useRouter();
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [imageURL, setImageURL] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!authUser) router.replace("/login");
  }, [router, authUser]);

  if (!authUser) return null;

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== "string") return;
      setImageURL(reader.result);
      await updateProfile({ profilePic: reader.result });
    };
    reader.readAsDataURL(file);
  }

  const displayName = authUser.fullName?.trim() || "Quick-Chat member";
  const profileImage = imageURL || authUser.profilePic || "/avatar.png";

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-base-200/40 px-4 pb-12 pt-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Your profile</h1>
          <p className="mt-2 text-base-content/70">
            Manage your photo and review the details connected to your account.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)]">
          <section
            aria-labelledby="profile-details-heading"
            className="rounded-xl border border-base-300 bg-base-100 p-5 sm:p-7"
          >
            <h2 id="profile-details-heading" className="text-lg font-semibold">
              Profile details
            </h2>

            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative size-24 shrink-0 sm:size-28">
                <img
                  src={profileImage}
                  alt={`${displayName}'s profile`}
                  className="size-full rounded-full border border-base-300 bg-base-200 object-cover"
                />
                {isUpdatingProfile && (
                  <span
                    className="absolute inset-0 grid place-items-center rounded-full bg-base-100/80 text-sm font-medium"
                    role="status"
                  >
                    Uploading
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <p className="break-words text-xl font-semibold">{displayName}</p>
                <p className="mt-1 break-all text-sm text-base-content/70">{authUser.email}</p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUpdatingProfile}
                  aria-describedby="profile-photo-help"
                  className="btn btn-primary btn-sm mt-4 min-h-11 gap-2 disabled:cursor-not-allowed"
                >
                  <Camera className="size-4" aria-hidden="true" />
                  {isUpdatingProfile ? "Uploading photo…" : "Change photo"}
                </button>
                <input
                  ref={fileInputRef}
                  id="profile-photo"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  tabIndex={-1}
                  aria-hidden="true"
                  onChange={handleImageUpload}
                  disabled={isUpdatingProfile}
                />
                <p id="profile-photo-help" className="mt-2 text-sm text-base-content/65">
                  Choose an image from your device.
                </p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="account-information-heading"
            className="rounded-xl border border-base-300 bg-base-100 p-5 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <CircleUserRound className="size-5 text-primary" aria-hidden="true" />
              <h2 id="account-information-heading" className="text-lg font-semibold">
                Account information
              </h2>
            </div>

            <dl className="mt-5 divide-y divide-base-300">
              <div className="flex items-start justify-between gap-4 py-4">
                <dt className="text-sm text-base-content/70">Member since</dt>
                <dd className="text-right text-sm font-medium">
                  {formatDateDDMMYY(authUser.createdAt)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-sm text-base-content/70">Account status</dt>
                <dd className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
                  <BadgeCheck className="size-4" aria-hidden="true" />
                  Active
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </main>
  );
}
