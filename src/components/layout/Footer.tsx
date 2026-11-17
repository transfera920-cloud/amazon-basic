import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="syllabus-overview" className="mt-6 sm:mt-8 border-t border-slate-800 bg-[#070e10] text-slate-400 text-xs sm:text-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Internal linking for SEO / crawlability */}
        <nav aria-label="登山教育相關連結" className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div>
            <h3 className="font-bold text-slate-200 mb-2">學習路徑</h3>
            <ul className="space-y-1.5">
              <li>
                <a href="https://amazon-hike.com/intro" className="hover:text-emerald-400 transition-colors">
                  登山入門教學總覽
                </a>
              </li>
              <li>
                <a href="https://amazon-hike.com/chapter01/" className="text-emerald-400 font-medium" aria-current="page">
                  第一章：登山入門指南
                </a>
              </li>
              <li>
                <a href="https://amazon-hike.com/chapter02/" className="hover:text-emerald-400 transition-colors">
                  第二章：登山行前規劃
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-200 mb-2">核心章節</h3>
            <ul className="space-y-1.5">
              <li>
                <a href="https://amazon-hike.com/chapter06/" className="hover:text-emerald-400 transition-colors">
                  登山裝備知識
                </a>
              </li>
              <li>
                <a href="https://amazon-hike.com/chapter07/" className="hover:text-emerald-400 transition-colors">
                  登山體能與技巧
                </a>
              </li>
              <li>
                <a href="https://amazon-hike.com/chapter26/" className="hover:text-emerald-400 transition-colors">
                  登山迷路完整教學
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-200 mb-2">協會資源</h3>
            <ul className="space-y-1.5">
              <li>
                <a href="https://amazon-hike.com/" className="hover:text-emerald-400 transition-colors">
                  活動行事曆與百岳行程
                </a>
              </li>
              <li>
                <a href="https://amazon-hike.com/tools" className="hover:text-emerald-400 transition-colors">
                  登山工具專區
                </a>
              </li>
            </ul>
          </div>
        </nav>

        <div className="border-t border-slate-800 pt-5 text-center">
          <a
            href="https://amazon-hike.com/"
            className="inline-block hover:text-emerald-400 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded"
            aria-label="前往亞馬遜國家山岳協會主網站"
          >
            <p className="text-xs text-slate-400" suppressHydrationWarning>
              © {new Date().getFullYear()}{' '}
              <span className="text-slate-300 font-medium">亞馬遜國家山岳協會</span>. 版權所有.
              登山教育普及推廣專案.
            </p>
          </a>
          <p className="mt-2 text-[11px] text-slate-500 max-w-2xl mx-auto leading-relaxed">
            本頁為「登山入門教學」系列第一章，建議與{' '}
            <a href="https://amazon-hike.com/intro" className="text-emerald-500/90 hover:text-emerald-400 underline underline-offset-2">
              登山入門教學總覽
            </a>{' '}
            一併閱讀，建立完整初學者學習路線。
          </p>
        </div>
      </div>
    </footer>
  );
};
