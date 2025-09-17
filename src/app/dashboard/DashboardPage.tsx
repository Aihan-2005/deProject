"use client";

import { useEffect, useState } from "react";
import { getUser, clearUser } from "@/lib/storage";
import type { User } from "@/types/user";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import Image from "next/image";

export default function DashboardPage() {
  const [user, setUserState] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedUser = getUser();

    if (!storedUser) {
      router.replace("/login");
    } else {
      setUserState(storedUser);
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin w-8 h-8 text-gray-500" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="max-w-md mx-auto mt-10 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
      <h1 className="text-2xl font-bold mb-6 text-center">داشبورد</h1>

      <div className="flex items-center gap-4 mb-6">
        <Image
          src={user.picture}
          alt={user.name}
          width={64}
          height={64}
          className="w-16 h-16 rounded-full border"
        />
        <div>
          <p className="font-semibold text-lg">{user.name}</p>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
      </div>

      <Button
        className="w-full"
        variant="destructive"
        onClick={() => {
          clearUser();
          router.replace("/login");
        }}
      >
        خروج
      </Button>
    </div>
  );
}
