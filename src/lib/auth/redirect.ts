import { redirect } from "next/navigation";

export const redirectIf = (condition: boolean, to: string) => {
  if (condition) {
    redirect(to);
  }
};
