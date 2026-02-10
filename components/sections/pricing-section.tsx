"use client";

import { motion } from "framer-motion";
import { Info, Check, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";

const includedItems = [
  "柜体板材（ENF级）",
  "柜门（同柜体或升级PET/肤感）",
  "基础五金（铰链、滑轨、拉手）",
  "专业设计服务",
  "上门安装服务",
  "终身质保",
];

const extraItems = [
  { name: "见光板", price: "同门板价格", desc: "柜体外露侧面装饰板" },
  { name: "灯带", price: "80-150元/米", desc: "含变压器和感应器" },
  { name: "长拉手", price: "免费升级", desc: "升级款长条拉手" },
  { name: "玻璃门", price: "补300-500元/㎡", desc: "升级为玻璃门板" },
  { name: "抽屉", price: "5平方送3个", desc: "额外增加抽屉" },
];

const budgetRanges = [
  {
    range: "2.5-4万",
    config: "基础配置",
    desc: "国产ENF级板材，基础五金",
    suitable: "小户型简约需求",
  },
  {
    range: "4-6万",
    config: "性价比配置",
    desc: "国产ENF级，品牌五金",
    suitable: "100-120㎡刚需住宅",
    recommended: true,
  },
  {
    range: "6-8万",
    config: "品质配置",
    desc: "进口板材，百隆五金",
    suitable: "120-150㎡改善型住宅",
  },
  {
    range: "8-12万",
    config: "高端配置",
    desc: "全进口配置，特殊工艺造型",
    suitable: "150㎡以上大平层/别墅",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
            透明报价 · 无隐藏费用
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            我们将报价思维导图完整呈现，让您花得明白。投影面积计价，所有增项提前告知。
          </p>
        </div>

        {/* Pricing Formula */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-stone-50 rounded-3xl p-8 sm:p-12 mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-stone-900 mb-2">
              投影面积计价公式
            </h3>
            <p className="text-stone-600">简单透明，一目了然</p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-8">
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-sm text-stone-500 mb-1">柜体宽度 × 高度</div>
              <div className="text-2xl font-bold text-stone-900">投影面积</div>
              <div className="text-xs text-stone-400 mt-1">单位：㎡</div>
            </div>
            <div className="text-2xl text-stone-400">×</div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-sm text-stone-500 mb-1">根据配置不同</div>
              <div className="text-2xl font-bold text-stone-900">单价</div>
              <div className="text-xs text-stone-400 mt-1">800-3000元/㎡</div>
            </div>
            <div className="text-2xl text-stone-400">=</div>
            <div className="bg-stone-800 rounded-2xl p-6 text-center text-white">
              <div className="text-sm text-stone-300 mb-1">柜体总价</div>
              <div className="text-2xl font-bold">总费用</div>
              <div className="text-xs text-stone-400 mt-1">增项另计</div>
            </div>
          </div>

          <p className="text-center text-sm text-stone-500">
            实际报价需根据具体方案，预约量尺后出具详细报价单
          </p>
        </motion.div>

        {/* Included vs Extra */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Included */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-green-50 rounded-2xl p-8 border border-green-100"
          >
            <h3 className="text-xl font-semibold text-green-900 mb-6 flex items-center">
              <Check className="h-6 w-6 mr-2" />
              标配包含
            </h3>
            <ul className="space-y-4">
              {includedItems.map((item) => (
                <li key={item} className="flex items-start text-green-800">
                  <Check className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Extra */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-stone-50 rounded-2xl p-8 border border-stone-200"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-stone-900">增项说明</h3>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-5 w-5 text-stone-400" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>所有增项会提前告知，经您确认后才施工</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="space-y-3">
              {extraItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between py-2 border-b border-stone-200 last:border-0"
                >
                  <div>
                    <span className="font-medium text-stone-900">{item.name}</span>
                    <p className="text-xs text-stone-500">{item.desc}</p>
                  </div>
                  <span className="text-stone-700 font-medium">{item.price}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Budget Ranges */}
        <div>
          <h3 className="text-xl font-semibold text-stone-900 text-center mb-8">
            参考预算区间（以120㎡房子估算）
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {budgetRanges.map((item) => (
              <motion.div
                key={item.range}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`rounded-2xl p-6 border-2 ${
                  item.recommended
                    ? "border-stone-800 bg-stone-50"
                    : "border-stone-200 bg-white"
                }`}
              >
                {item.recommended && (
                  <span className="inline-block bg-stone-800 text-white text-xs px-3 py-1 rounded-full mb-3">
                    最受欢迎
                  </span>
                )}
                <div className="text-2xl font-bold text-stone-900 mb-1">
                  {item.range}
                </div>
                <div className="text-sm font-medium text-stone-700 mb-2">
                  {item.config}
                </div>
                <p className="text-sm text-stone-600 mb-3">{item.desc}</p>
                <p className="text-xs text-stone-500">{item.suitable}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="bg-stone-800 hover:bg-stone-700 text-white rounded-full px-8"
          >
            <Link href="#booking">
              <Calculator className="mr-2 h-5 w-5" />
              获取详细报价
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
