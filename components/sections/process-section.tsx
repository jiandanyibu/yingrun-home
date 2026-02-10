"use client";

import { motion } from "framer-motion";
import { Ruler, PenTool, Factory, Wrench, Shield, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Ruler,
    title: "预约量尺",
    subtitle: "免费上门",
    description: "专业设计师上门精准测量，沟通需求与预算",
    detail: "免费上门 · 精准测量 · 需求沟通",
  },
  {
    icon: PenTool,
    title: "方案设计",
    subtitle: "效果图",
    description: "3-5个工作日出具效果图和详细报价单",
    detail: "效果图 · 方案确认 · 合同签订",
  },
  {
    icon: Factory,
    title: "工厂生产",
    subtitle: "25天周期",
    description: "自有工厂生产，进度实时可查，工期有保障",
    detail: "25天周期 · 进度可查 · 品质把控",
  },
  {
    icon: Wrench,
    title: "专业安装",
    subtitle: "标准化施工",
    description: "经验丰富的安装团队，现场保护，完工清洁",
    detail: "专业团队 · 现场保护 · 完工清洁",
  },
  {
    icon: Shield,
    title: "售后保障",
    subtitle: "终身质保",
    description: "整体终身质保，问题24小时内响应",
    detail: "终身质保 · 24小时响应",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
            服务流程 · 5步安心装家
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            标准化服务流程，从量尺到售后，每一步都有保障
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-0.5 bg-stone-200" />

          <div className="grid gap-8 lg:grid-cols-5 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-6 border border-stone-100 hover:shadow-lg transition-shadow h-full">
                  {/* Step Number */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-stone-800 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 bg-stone-100 rounded-xl flex items-center justify-center mb-4 mx-auto lg:mx-0">
                    <step.icon className="h-7 w-7 text-stone-700" />
                  </div>

                  {/* Content */}
                  <div className="text-center lg:text-left">
                    <div className="text-xs text-stone-500 mb-1">{step.subtitle}</div>
                    <h3 className="text-lg font-semibold text-stone-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-stone-600 mb-3">{step.description}</p>
                    <p className="text-xs text-stone-400">{step.detail}</p>
                  </div>
                </div>

                {/* Arrow (Mobile) */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-4 lg:hidden">
                    <ArrowRight className="h-6 w-6 text-stone-300 rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "0元", label: "上门量尺" },
            { value: "25天", label: "标准工期" },
            { value: "100%", label: "合同保障" },
            { value: "24h", label: "售后响应" },
          ].map((item) => (
            <div key={item.label} className="text-center p-6 bg-white rounded-2xl">
              <div className="text-2xl font-bold text-stone-900">{item.value}</div>
              <div className="text-sm text-stone-600 mt-1">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
