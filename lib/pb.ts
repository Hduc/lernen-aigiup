import PocketBase from "pocketbase";

export const pb = new PocketBase(
  typeof window === "undefined" ? "https://lernen.aigiup.com" : window.location.origin,
);
pb.autoCancellation(false);
