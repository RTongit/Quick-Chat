// This is complete UI
import { Users } from "lucide-react";

export default function SidebarSkeleton() {
  // Create 8 skeleton items
  const skeletonContacts = Array(8).fill(null);

  return (
    <aside
      className="h-full w-full shrink-0 border-r border-base-300 transition-all duration-200 sm:w-64 lg:w-72
    flex flex-col"
    >
      {/* Header */}
      <div className="border-b border-base-300 w-full p-5">
        <div className="flex items-center gap-2">
          <Users className="w-6 h-6" />
          <span className="font-medium">Contacts</span>
        </div>
        <div className="skeleton mt-3 h-4 w-36" />
      </div>

      <div className="p-3 sm:p-4">
        <div className="skeleton h-11 w-full rounded-md" />
      </div>

      {/* Skeleton Contacts */}
      <div className="overflow-y-auto w-full py-3">
        {skeletonContacts.map((_, idx) => (
          <div key={idx} className="w-full p-3 flex items-center gap-3">
            {/* Avatar skeleton */}
            <div className="relative">
              <div className="skeleton size-12 rounded-full" />
            </div>

            <div className="text-left min-w-0 flex-1">
              <div className="skeleton h-4 w-32 mb-2" />
              <div className="skeleton h-3 w-16" />
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

