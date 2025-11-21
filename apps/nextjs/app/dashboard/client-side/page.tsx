"use client";

import { authClient } from "@/lib/auth/auth-client";
import { ArrowLeft, Loader2 } from "lucide-react";
import { redirect } from "next/navigation";
import Link from "next/link";

const Page = () => {
  const { data, error, isPending } = authClient.useSession();
  if (isPending) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="animate-spin" />
      </div>
    );
  }
  if (!data || error) {
    redirect("/");
  }

  return (
    <div>
      <div className="border-b p-3">
        <div className="mb-2">
          <Link href={"/"} passHref>
            <button className="flex items-center gap-1 text-sm cursor-pointer hover:underline">
              <ArrowLeft size={13} /> Back to Home
            </button>
          </Link>
        </div>
        <h1 className="text-2xl font-medium">Client-side</h1>
        <p className="font-medium">
          Protect resources using {""}
          <span className="underline">authClient</span> on client-side
        </p>
      </div>

      <div className="overflow-x-auto p-3">
        <pre className="font-mono text-xs">{JSON.stringify(data, null, 2)}</pre>
      </div>
    </div>
  );
};

export default Page;
