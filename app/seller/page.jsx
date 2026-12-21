
import { redirect } from "next/navigation";
import AddProduct from "./add-product/page";
import { auth, currentUser } from "@clerk/nextjs/server";

export const dynamic = "force-dynamic";

export default async function SellerPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/");
  }

  const user = await currentUser();

  if (user?.publicMetadata?.role !== "seller") {
    redirect("/");
  }

  return <AddProduct />;
}
