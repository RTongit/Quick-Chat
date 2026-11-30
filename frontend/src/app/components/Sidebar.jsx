import { useEffect, useMemo, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import SidebarLoadingSkeleton from "./Skeletons/SidebarLoadingSkeleton";
import { Search, User, X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import Image from "next/image";

export default function Sidebar() {
  const {
    users,
    usersError,
    selectedUser,
    setSelectedUser,
    isUsersLoading,
    getUsers,
  } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const filteredUsers = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return users;
    return users.filter((user) =>
      user.fullName?.toLocaleLowerCase().includes(normalizedQuery)
    );
  }, [query, users]);

  if (isUsersLoading) return <SidebarLoadingSkeleton />;

  return (
    <aside
      aria-label="Contacts"
      className={`${selectedUser ? "hidden sm:flex" : "flex"} h-full w-full shrink-0 flex-col border-r border-base-300 transition-[width] duration-200 sm:w-64 lg:w-72`}
    >
      <div className="w-full border-b border-base-300 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <User className="size-5 shrink-0" aria-hidden="true" />
          <h2 className="font-semibold">Contacts</h2>
        </div>
        <p className="mt-1 text-sm text-base-content/65">Find someone to chat with</p>
      </div>

      <div className="p-3 sm:p-4">
        <label className="sr-only" htmlFor="contact-search">Search contacts</label>
        <div className="flex h-11 items-center gap-2 rounded-md border border-base-300 bg-base-100 px-3 focus-within:border-primary focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary">
          <Search className="size-4 shrink-0 text-base-content/60" aria-hidden="true" />
          <input
            id="contact-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search contacts"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-base-content/55"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear contact search"
              className="grid size-8 shrink-0 place-items-center rounded hover:bg-base-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        {usersError ? (
          <div className="mx-2 mt-2 rounded-md border border-error/40 bg-error/5 p-4" role="alert">
            <p className="font-medium">Contacts couldn’t load</p>
            <p className="mt-1 text-sm text-base-content/70">Check your connection and try again.</p>
            <button
              type="button"
              onClick={getUsers}
              className="mt-3 min-h-11 rounded-md bg-primary px-4 text-sm font-semibold text-primary-content hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Try again
            </button>
          </div>
        ) : users.length === 0 ? (
          <p className="px-3 py-5 text-sm text-base-content/70" role="status">
            No contacts available yet. People who join Quick-Chat will appear here.
          </p>
        ) : filteredUsers.length === 0 ? (
          <div className="px-3 py-5 text-sm text-base-content/70" role="status">
            <p>No contacts match “{query.trim()}”.</p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-2 min-h-11 font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Clear search
            </button>
          </div>
        ) : (
          <ul className="space-y-1">
            {filteredUsers.map((user) => {
              const isOnline = onlineUsers.includes(user._id);
              const isSelected = selectedUser?._id === user._id;

              return (
                <li key={user._id}>
                  <button
                    type="button"
                    onClick={() => setSelectedUser(user)}
                    aria-pressed={isSelected}
                    aria-label={`${user.fullName}, ${isOnline ? "online" : "offline"}`}
                    className={`flex min-h-16 w-full items-center gap-3 rounded-md px-3 py-2 text-left transition-colors hover:bg-base-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${isSelected ? "bg-base-200 ring-1 ring-primary" : ""}`}
                  >
                    <span className="relative size-12 shrink-0">
                      <Image
                        fill
                        sizes="48px"
                        src={user.profilePic || "/avatar.png"}
                        alt=""
                        className="rounded-full object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 right-0 size-3 rounded-full ring-2 ring-base-100 ${isOnline ? "bg-success" : "bg-base-content/35"}`}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{user.fullName}</span>
                      <span className="block text-sm text-base-content/65">
                        {isOnline ? "Online" : "Offline"}
                        <span className="sr-only"> · presence status</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
