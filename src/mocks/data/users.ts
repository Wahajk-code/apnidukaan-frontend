import type { User } from "@/domain/user/types";

export const users: User[] = [
  { id: "user-1", name: "Hina Ahmed", email: "buyer@apnidukaan.dev", role: "buyer", campus: "NUST H-12" },
  { id: "user-2", name: "Sadaf Khan", email: "seller@apnidukaan.dev", role: "seller", campus: "LUMS DHA" },
  { id: "user-3", name: "Admin Team", email: "admin@apnidukaan.dev", role: "admin", campus: "Platform Ops" }
];
