import { auth } from "@clerk/nextjs/server";
import authSeller from "@/lib/authSeller";
import Order from "@/models/Order";
import { NextResponse } from "next/server";
import connectDB from "@/config/db";

export async function GET(request) {
  try {
    const { userId } = await auth(request);
    const isSeller = await authSeller(userId);

    if(!isSeller) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 403 });
    }
    await connectDB();

    

    const orders = await Order.find({ userId })
      .populate("items.productId")
      .sort({ date: -1 });

    return NextResponse.json({ success: true, orders });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
