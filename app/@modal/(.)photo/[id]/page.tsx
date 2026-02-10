"use client";

import { PHOTOS } from "@/app/photos";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";

import { use } from "react";

export default function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);

  const photo = PHOTOS.find((photo) => photo.id === id);

  return (
    <Dialog open={true} onOpenChange={() => router.back()}>
      <DialogTrigger asChild>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{photo?.name}</DialogTitle>
          <div className="w-40 h-40 mx-auto mb-6 relative rounded-full overflow-hidden shadow-inner flex items-center justify-center">
            <img
              src={photo?.url}
              alt={photo?.name}
              className="object-contain w-full h-full"
            />
          </div>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
