"use client";

import dynamic from "next/dynamic";
import { MapSkeleton } from "@/components/shared/SkeletonLoaders";

const StadiumMap = dynamic(() => import("./StadiumMap"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

export { StadiumMap as StadiumMapClient };
