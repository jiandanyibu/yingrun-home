"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import guides from "@/data/guides.json";

const categoryColors: Record<string, string> = {
  板材: "bg-amber-100 text-amber-800",
  五金: "bg-blue-100 text-blue-800",
  合同: "bg-red-100 text-red-800",
  设计: "bg-green-100 text-green-800",
  安装: "bg-purple-100 text-purple-800",
};

export default function GuidesSection() {
  return (
    <section id="guides" className="py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
              避坑指南 · 装修前必看
            </h2>
            <p className="text-stone-600 max-w-xl">
              从业多年总结的经验，帮您避开全屋定制的常见陷阱
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="mt-4 md:mt-0 rounded-full"
          >
            <Link href="#booking">
              获取《避坑思维导图》
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Guides Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {guides.map((guide, index) => (
            <motion.article
              key={guide.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="bg-stone-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
                {/* Cover Image Placeholder */}
                <div className="aspect-[4/3] bg-stone-200 flex items-center justify-center">
                  <BookOpen className="h-12 w-12 text-stone-400" />
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <Badge
                    className={`w-fit mb-3 ${
                      categoryColors[guide.category] ||
                      "bg-stone-100 text-stone-700"
                    }`}
                  >
                    {guide.category}
                  </Badge>

                  <h3 className="text-lg font-semibold text-stone-900 mb-2 group-hover:text-stone-700 transition-colors">
                    {guide.title}
                  </h3>

                  <p className="text-sm text-stone-600 mb-4 flex-1">
                    {guide.summary}
                  </p>

                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {guide.readTime}分钟阅读
                    </span>
                    <span className="group-hover:translate-x-1 transition-transform flex items-center">
                      阅读
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* SEO Keywords */}
        <div className="mt-16 p-6 bg-stone-50 rounded-2xl">
          <h3 className="text-sm font-medium text-stone-700 mb-4">
            热门搜索关键词
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              "淄博全屋定制",
              "淄博定制衣柜",
              "淄博定制橱柜",
              "淄博爱格板",
              "淄博装修避坑",
              "淄博整屋定制",
              "淄博大平层装修",
              "淄博精装房微改",
              "板材怎么选",
              "全屋定制报价",
            ].map((keyword) => (
              <span
                key={keyword}
                className="px-3 py-1 bg-white rounded-full text-sm text-stone-600 border border-stone-200"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
