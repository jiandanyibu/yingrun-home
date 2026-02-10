"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, ChevronLeft, ChevronRight, MapPin, Calendar, Maximize2 } from "lucide-react";
import cases from "@/data/cases.json";

const categories = ["全部", "客厅", "卧室", "厨房", "全屋"];

export default function FeaturedCases() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredCases = cases.filter(
    (c) => c.isFeatured && (activeCategory === "全部" || c.spaceType.includes(activeCategory))
  );

  const currentCase = filteredCases[currentIndex] || filteredCases[0];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredCases.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === filteredCases.length - 1 ? 0 : prev + 1));
  };

  if (!currentCase) return null;

  return (
    <section id="cases" className="py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
            精选案例 · 效果图 vs 实景对比
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            真实完工案例，效果图与实景对比，客户真实评价，可预约参观工地
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setCurrentIndex(0);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-stone-800 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Case Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCase.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="overflow-hidden border-stone-200 shadow-lg">
              <CardContent className="p-0">
                {/* Case Image */}
                <div className="relative h-[400px] sm:h-[500px] bg-stone-100">
                  {currentCase.afterImages && currentCase.afterImages.length > 0 ? (
                    <Image
                      src={currentCase.afterImages[0]}
                      alt={currentCase.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 1200px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center text-stone-400">
                        <Maximize2 className="h-12 w-12 mx-auto mb-2" />
                        <p>案例图片</p>
                        <p className="text-sm">{currentCase.title}</p>
                      </div>
                    </div>
                  )}
                  {/* Label */}
                  <div className="absolute top-4 right-4 bg-green-600/90 text-white px-3 py-1 rounded-full text-sm">
                    实景完工
                  </div>
                </div>

                {/* Case Info */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-stone-900 mb-2">
                        {currentCase.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-stone-600">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {currentCase.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          工期45天
                        </span>
                        <span>预算：{currentCase.budgetRange}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {currentCase.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-stone-100 text-stone-700">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  {currentCase.testimonial && (
                    <div className="bg-stone-50 rounded-xl p-4 sm:p-6 mb-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-stone-200 rounded-full flex items-center justify-center">
                          <Play className="h-5 w-5 text-stone-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-stone-700 italic mb-2">
                            &ldquo;{currentCase.testimonial.content}&rdquo;
                          </p>
                          <p className="text-sm text-stone-500">
                            —— {currentCase.testimonial.clientName}（已授权出镜）
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline" className="rounded-full">
                      查看详情
                    </Button>
                    <Button className="bg-stone-800 hover:bg-stone-700 text-white rounded-full">
                      预约参观此案例
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-50 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-stone-600" />
          </button>
          <span className="text-stone-600">
            {currentIndex + 1} / {filteredCases.length}
          </span>
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-50 transition-colors"
          >
            <ChevronRight className="h-5 w-5 text-stone-600" />
          </button>
        </div>
      </div>
    </section>
  );
}
