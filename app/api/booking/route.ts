import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const bookingSchema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^1[3-9]\d{9}$/),
  community: z.string().min(2),
  area: z.string(),
  budgetRange: z.enum(["10-15万", "15-20万", "20-30万", "30万+"]),
  houseType: z.enum(["毛坯", "精装微改", "二手房翻新"]),
  source: z.enum(["抖音", "小红书", "朋友推荐", "搜索", "其他"]),
  notes: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 验证数据
    const validatedData = bookingSchema.parse(body);

    // 这里可以添加：
    // 1. 保存到数据库
    // 2. 发送短信通知
    // 3. 发送微信通知
    // 4. 发送邮件

    console.log("New booking:", validatedData);

    // 模拟处理延迟
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      {
        success: true,
        message: "预约成功",
        data: validatedData
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "数据验证失败",
          errors: error.issues
        },
        { status: 400 }
      );
    }

    console.error("Booking error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "服务器错误"
      },
      { status: 500 }
    );
  }
}
