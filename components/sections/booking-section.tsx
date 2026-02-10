"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Phone, MapPin, Clock, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import siteConfig from "@/data/site-config.json";

const bookingSchema = z.object({
  name: z.string().min(2, "姓名至少2个字").max(10, "姓名不超过10个字"),
  phone: z.string().regex(/^1[3-9]\d{9}$/, "请输入正确的手机号"),
  community: z.string().min(2, "请输入小区名称"),
  area: z.string().regex(/^(\d{1,3})(\.\d{1,2})?$/, "请输入有效的面积"),
  budgetRange: z.enum(["2.5-4万", "4-6万", "6-8万", "8-12万"]).refine((val) => val !== undefined, {
    message: "请选择预算区间",
  }),
  houseType: z.enum(["毛坯", "精装微改", "二手房翻新"]).refine((val) => val !== undefined, {
    message: "请选择房屋类型",
  }),
  source: z.enum(["抖音", "小红书", "朋友推荐", "搜索", "其他"]).refine((val) => val !== undefined, {
    message: "请选择了解渠道",
  }),
  notes: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function BookingSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSuccess(true);
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
      }
    } catch (error) {
      console.error("提交失败:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-24 bg-stone-900 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            开始您的定制之旅
          </h2>
          <p className="text-stone-400 max-w-2xl mx-auto">
            预约免费上门量尺，获取专属方案和详细报价
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              {isSuccess ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">预约成功！</h3>
                  <p className="text-stone-400">
                    我们将在24小时内与您联系，请保持电话畅通
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <Label htmlFor="name" className="text-white mb-2 block">
                        姓名 *
                      </Label>
                      <Input
                        id="name"
                        placeholder="您的称呼"
                        className="bg-white/10 border-white/20 text-white placeholder:text-stone-500"
                        {...register("name")}
                      />
                      {errors.name && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <Label htmlFor="phone" className="text-white mb-2 block">
                        电话 *
                      </Label>
                      <Input
                        id="phone"
                        placeholder="您的手机号"
                        className="bg-white/10 border-white/20 text-white placeholder:text-stone-500"
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    {/* Community */}
                    <div>
                      <Label
                        htmlFor="community"
                        className="text-white mb-2 block"
                      >
                        小区名称 *
                      </Label>
                      <Input
                        id="community"
                        placeholder="如：绿城百合花园"
                        className="bg-white/10 border-white/20 text-white placeholder:text-stone-500"
                        {...register("community")}
                      />
                      {errors.community && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.community.message}
                        </p>
                      )}
                    </div>

                    {/* Area */}
                    <div>
                      <Label htmlFor="area" className="text-white mb-2 block">
                        房屋面积 (㎡) *
                      </Label>
                      <Input
                        id="area"
                        placeholder="如：140"
                        className="bg-white/10 border-white/20 text-white placeholder:text-stone-500"
                        {...register("area")}
                      />
                      {errors.area && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.area.message}
                        </p>
                      )}
                    </div>

                    {/* Budget */}
                    <div>
                      <Label className="text-white mb-2 block">预算区间 *</Label>
                      <Select
                        onValueChange={(value) =>
                          setValue("budgetRange", value as BookingFormData["budgetRange"])
                        }
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
                          <SelectValue placeholder="请选择预算" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2.5-4万">2.5-4万</SelectItem>
                          <SelectItem value="4-6万">4-6万</SelectItem>
                          <SelectItem value="6-8万">6-8万</SelectItem>
                          <SelectItem value="8-12万">8-12万</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.budgetRange && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.budgetRange.message}
                        </p>
                      )}
                    </div>

                    {/* House Type */}
                    <div>
                      <Label className="text-white mb-2 block">房屋类型 *</Label>
                      <Select
                        onValueChange={(value) =>
                          setValue("houseType", value as BookingFormData["houseType"])
                        }
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
                          <SelectValue placeholder="请选择类型" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="毛坯">毛坯</SelectItem>
                          <SelectItem value="精装微改">精装微改</SelectItem>
                          <SelectItem value="二手房翻新">二手房翻新</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.houseType && (
                        <p className="text-red-400 text-sm mt-1">
                          {errors.houseType.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Source */}
                  <div>
                    <Label className="text-white mb-2 block">
                      从哪了解到我们 *
                    </Label>
                    <Select
                      onValueChange={(value) =>
                        setValue("source", value as BookingFormData["source"])
                      }
                    >
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue placeholder="请选择渠道" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="抖音">抖音</SelectItem>
                        <SelectItem value="小红书">小红书</SelectItem>
                        <SelectItem value="朋友推荐">朋友推荐</SelectItem>
                        <SelectItem value="搜索">搜索</SelectItem>
                        <SelectItem value="其他">其他</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.source && (
                      <p className="text-red-400 text-sm mt-1">
                        {errors.source.message}
                      </p>
                    )}
                  </div>

                  {/* Notes */}
                  <div>
                    <Label htmlFor="notes" className="text-white mb-2 block">
                      备注需求（可选）
                    </Label>
                    <Textarea
                      id="notes"
                      placeholder="如：喜欢极简风格、需要大量收纳空间等"
                      className="bg-white/10 border-white/20 text-white placeholder:text-stone-500 min-h-[100px]"
                      {...register("notes")}
                    />
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-white text-stone-900 hover:bg-stone-100 rounded-full h-14 text-base font-medium"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        提交中...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        立即预约
                      </>
                    )}
                  </Button>

                  <p className="text-center text-sm text-stone-500">
                    承诺：24小时内回电，免费上门量尺 + 出3D效果图
                  </p>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            {/* QR Code Placeholder */}
            <div className="bg-white rounded-2xl p-6 text-center">
              <h3 className="text-stone-900 font-semibold mb-4">
                扫码加微信，直接沟通
              </h3>
              <div className="aspect-square bg-stone-100 rounded-xl flex items-center justify-center mb-4 max-w-[200px] mx-auto">
                <div className="text-stone-400 text-center">
                  <div className="text-4xl mb-2">📱</div>
                  <p className="text-sm">微信二维码</p>
                </div>
              </div>
              <p className="text-sm text-stone-500">
                免费领取《全屋定制避坑思维导图》
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">电话咨询</h4>
                  <p className="text-stone-400 text-sm">
                    {siteConfig.contact.phone}
                  </p>
                  <p className="text-stone-500 text-xs mt-1">
                    工作时间：9:00-18:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">展厅地址</h4>
                  <p className="text-stone-400 text-sm">
                    {siteConfig.contact.address}
                  </p>
                  <p className="text-stone-500 text-xs mt-1">
                    欢迎预约参观
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">服务承诺</h4>
                  <p className="text-stone-400 text-sm">
                    {siteConfig.service.responseTime}
                  </p>
                  <p className="text-stone-500 text-xs mt-1">
                    {siteConfig.service.measureTime}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
