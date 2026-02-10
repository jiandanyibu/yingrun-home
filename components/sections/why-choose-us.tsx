"use client";

import { motion } from "framer-motion";
import { Factory, Receipt, Clock, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const features = [
  {
    icon: Factory,
    title: "10000㎡自有工厂",
    description: "2条德系生产线，欢迎实地参观，质量可控更放心",
    link: "#factory",
    linkText: "了解工厂",
  },
  {
    icon: Receipt,
    title: "透明投影报价",
    description: "无隐藏增项，所有费用提前告知，写进合同",
    link: "#pricing",
    linkText: "查看报价",
  },
  {
    icon: Clock,
    title: "45天标准工期",
    description: "自有产能排期可控，延期按日赔付",
    link: "#process",
    linkText: "查看流程",
  },
  {
    icon: Shield,
    title: "终身质保",
    description: "柜体五金终身质保，问题24小时内响应",
    link: "#booking",
    linkText: "预约咨询",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
            为什么选择我们
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            工厂直营模式，去掉中间环节，让品质与价格都更有优势
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-white rounded-2xl p-6 h-full border border-stone-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-stone-700" />
                </div>
                <h3 className="text-lg font-semibold text-stone-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-stone-600 text-sm mb-4">
                  {feature.description}
                </p>
                <Link
                  href={feature.link}
                  className="inline-flex items-center text-sm font-medium text-stone-700 hover:text-stone-900"
                >
                  {feature.linkText}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Factory Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-stone-800 rounded-3xl overflow-hidden"
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 sm:p-12 flex flex-col justify-center">
              <Badge className="w-fit mb-4 bg-stone-700 text-stone-200 hover:bg-stone-700">
                工厂直营
              </Badge>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                10000㎡现代化生产基地
              </h3>
              <p className="text-stone-300 mb-6">
                2条德国豪迈生产线，激光封边工艺，从开料到封边全程可控。
                欢迎预约实地参观，亲眼见证品质诞生。
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "德国豪迈激光封边机",
                  "德国豪迈数控加工中心",
                  "全自动板材仓储系统",
                  "环保除尘处理设备",
                ].map((item) => (
                  <li key={item} className="flex items-center text-stone-300">
                    <Check className="h-5 w-5 text-green-400 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="w-fit bg-white text-stone-900 hover:bg-stone-100 rounded-full"
              >
                <Link href="#booking">预约工厂参观</Link>
              </Button>
            </div>
            <div className="bg-stone-700 min-h-[300px] flex items-center justify-center">
              <div className="text-center text-stone-400">
                <Factory className="h-16 w-16 mx-auto mb-4" />
                <p>工厂实景图</p>
                <p className="text-sm">10000㎡生产基地</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
