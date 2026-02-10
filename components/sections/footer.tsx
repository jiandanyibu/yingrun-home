"use client";

import Link from "next/link";
import { Phone, MapPin, Mail } from "lucide-react";
import siteConfig from "@/data/site-config.json";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 text-stone-400 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center">
                <span className="text-stone-900 font-bold text-sm">定</span>
              </div>
              <span className="text-white font-semibold text-lg">
                {siteConfig.site.name}
              </span>
            </div>
            <p className="text-sm mb-4">
              专注淄博改善型住宅全屋定制，10000㎡自有工厂，透明报价，欢迎实地参观。
            </p>
            <p className="text-xs text-stone-500">
              服务范围：{siteConfig.service.coverage}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">快速导航</h4>
            <ul className="space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">服务项目</h4>
            <ul className="space-y-3">
              <li>整体衣柜</li>
              <li>厨房橱柜</li>
              <li>客厅收纳</li>
              <li>书房定制</li>
              <li>卧室衣帽间</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">联系我们</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            © {currentYear} {siteConfig.site.name} 版权所有
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="#" className="hover:text-white transition-colors">
              隐私政策
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              服务条款
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
