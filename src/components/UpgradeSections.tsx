import React from 'react';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="mb-8 rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">新手第一次爬山先學觀念，不先買裝備：安全回家才是完成一次山行，登頂只是走到一半。先分清郊山、中級山與高山，再練體能、技術、判斷、心理四大能力。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>不能只看海拔判斷難度，距離、爬升、地形、天氣與撤退點都要看。</li>
<li>設定折返時間，時間到就撤退，不被登頂欲望綁架。</li>
<li>行前完成路線、天氣、裝備、留守、導航與停損檢查。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：新手最容易被網路誤導</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">吸收太多網路文章</h4><p className="text-sm text-slate-300 leading-relaxed">網路上會曝光的文章，多半是新手寫的，只是熟悉網路操作；上太多登山課程，也容易太過理論。看文章、選課程要先看對方有沒有帶隊經驗，理論要能落到現場判斷，不要把曝光量與課堂知識當專業。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">聊天就知道程度</h4><p className="text-sm text-slate-300 leading-relaxed">光是聊天就知道一個人爬山到什麼程度。問他怎麼判斷天氣、怎麼撤退、怎麼準備，比問爬過幾座百岳更準。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">聽不進建議就改行程</h4><p className="text-sm text-slate-300 leading-relaxed">聽不進或聽不懂領隊建議，或太自我中心、沒有團隊意識的新手，我會勸退或改行程。山上最危險的不是體力差，是只想自己登頂、不顧隊友，硬要照自己的想法走。</p></div>
</div>
</section>);
const FAQS:{q:string;a:React.ReactNode}[]=[
{q:'第一次爬山該從哪裡開始？',a:<>從標示清楚的入門郊山開始，先學觀念與行前準備，再逐步挑戰中級山與高山。延伸閱讀：<a className={linkCls} href="/chapter28/">新手第一次爬山去哪裡</a>、<a className={linkCls} href="/intro">登山入門教學</a>。</>},
{q:'登山新手最容易犯的錯誤是什麼？',a:<>吸收太多網路文章、上太多課程太過理論，把曝光量與課堂知識當專業；高估自己、過度追求登頂、缺乏行前規劃。先看作者與講師帶隊經驗，再決定要不要相信。</>},
{q:'什麼是折返時間？為什麼重要？',a:<>出發前先設定最晚折返時刻，時間到不管到哪裡都撤退。它是防止摸黑、體力耗盡與天候惡化的停損線。延伸閱讀：<a className={linkCls} href="/chapter25/">登山時間與光線風險管理</a>。</>},
{q:'登山體能要練到什麼程度才夠？',a:<>先能穩定走完目標路線的距離與爬升，負重後還保留餘裕。新手每小時爬升約 250 至 350 公尺估算，並預留緩衝，不要用平地跑步成績推估山區負荷。延伸閱讀：<a className={linkCls} href="/chapter07/">登山體能訓練</a>。</>},
{q:'一個人可以去爬山嗎？',a:<>新手不建議獨攀。先跟團或跟有經驗的夥伴，學會導航、天氣判斷與撤退，再評估獨攀風險，並一定要留守與保險。延伸閱讀：<a className={linkCls} href="/chapter23/">登山留守人</a>、<a className={linkCls} href="/chapter26/">登山迷路怎麼辦</a>。</>},
{q:'新手裝備先準備什麼？',a:<>登山鞋、背包、兩截式雨衣、頭燈、水、行動糧、保暖衣物、離線地圖與行動電源。不要先買名牌，功能合用最重要。延伸閱讀：<a className={linkCls} href="/chapter06/">登山裝備清單</a>。</>},
];
export const FaqAuthor: React.FC=()=>(
<section aria-label="更多常見問題與作者" className="mb-8 rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">新手第一次爬山常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括國家公園署入園規定、警政署入山申請、中央氣象署氣象預報與消防署山域救援資訊。法規、路況與天氣請一律以主管機關最新公告為準。最後更新：2026 年 12 月，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter02/">登山行前規劃</a>、<a className={linkCls} href="/chapter06/">登山裝備清單</a>、<a className={linkCls} href="/chapter28/">新手第一次爬山去哪裡</a>、<a className={linkCls} href="/chapter38/">安全感陷阱</a>、<a className={linkCls} href="/chapter26/">登山迷路怎麼辦</a>。</p>
</div>
</section>);
