import React, { useState } from 'react';
import { Leaf, Wind, Droplets, Code, Layout, Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react';

// --- 資料定義區 ---

const termsDictionary = {
  '測試驅動開發（TDD）': '【報告洞察】TDD 是防止 AI 產生「驗證錯誤行為」的最有效方式，它將測試轉化為一種強大的提示詞工程（Prompt Engineering）。',
  '中間環節（Middle Loop）': '【報告洞察】介於個人開發（內圈）與部署營運（外圈）之間的新工作層級。主要負責拆解任務、引導與審查 AI 代理的產出。',
  '爆炸半徑（Blast Radius）': '【報告洞察】指程式碼出錯時造成的業務影響範圍。報告建議依此進行「風險分級」，以決定哪些模組需要人類深度審查。',
  '爆炸半徑': '【報告洞察】指程式碼出錯時造成的業務影響範圍。報告建議依此進行「風險分級」，以決定哪些模組需要人類深度審查。',
  '系統約束（Constraints）': '【報告洞察】利用程式語言特性（如強型別）來限制 AI 產出的邊界，使「錯誤的程式碼無法被表達（unrepresentable）」。',
  '約束條件': '【報告洞察】利用程式語言特性（如強型別）來限制 AI 產出的邊界，使「錯誤的程式碼無法被表達（unrepresentable）」。',
  '邊界物件（Boundary objects）': '【報告洞察】能讓不同角色（PM、設計師、開發者）用各自習慣的方式工作，同時維持共識與共享視野的協作工具。',
  '語意層（Semantic layers）': '【報告洞察】讓 AI 代理能夠真正理解業務領域的基礎架構，例如將設計系統轉化為 AI 可讀取與執行的模型。',
  '決策表（Decision tables）': '【報告洞察】高度結構化的需求格式。由於傳統 User Story 太模糊，決策表能給予 AI 足夠的精確度來產出正確程式碼。',
  '狀態機': '【報告洞察】精確定義系統狀態轉換的結構化格式，能取代模糊的文字敘述，給予 AI 明確無歧義的實作目標。'
};

const ParseContent = ({ text }) => {
  if (!text) return null;
  // 將長度長的詞彙排前面，避免部份匹配（例如先配對"爆炸半徑"而遺漏"（Blast Radius）"）
  const keys = Object.keys(termsDictionary).sort((a, b) => b.length - a.length);
  const regex = new RegExp(`(${keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) => {
        if (termsDictionary[part]) {
          return (
            <span key={i} className="relative inline-block group cursor-help text-[#4A554A] border-b border-dashed border-[#8B9A8B] hover:text-[#2d332d] transition-colors">
              <span className="relative z-10">{part}</span>
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-4 bg-white text-sm text-[#4A554A] rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.12)] border border-[#F0EFEA] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 pointer-events-none text-left font-sans leading-relaxed block">
                {termsDictionary[part]}
                {/* 氣泡對話框的小三角形 */}
                <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-8 border-transparent border-t-white block"></span>
                <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-[2px] border-8 border-transparent border-t-[#F0EFEA] -z-10 block"></span>
              </span>
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
};

const rolesData = {
  engineer: {
    id: 'engineer',
    title: '工程師',
    icon: <Code className="w-5 h-5" />,
    greeting: '工程的嚴謹並未消失，只是換了地方生長。',
    description: '當 AI 能夠代勞大部份的程式碼撰寫，我們無需擔憂失去舞台。真正的工程價值正在轉移：從「寫程式」走向「系統理解與風險控制」。這是一個成為架構引導者與 AI 監督者的美好契機。',
    insights: [
      {
        title: '測試即是最好的提示詞',
        content: '測試驅動開發（TDD）重新綻放光芒。先寫好測試，能避免 AI 寫出「為了通過測試而捏造」的錯誤程式碼。測試成為了確保品質的防護網。'
      },
      {
        title: '管理「中間環節」',
        content: '在內圈的編碼與外圈的交付之間，誕生了新的「中間環節（Middle Loop）」。這需要您拆解問題、評估 AI 產出，並維持系統架構的優雅與一致性。'
      },
      {
        title: '風險分級的智慧',
        content: '不再需要逐行審查每一段程式碼。根據業務的「爆炸半徑（Blast Radius）」來分級：內部工具交給自動化驗證，核心系統則保留人類的深度審查。'
      }
    ],
    steps: [
      {
        step: '01',
        title: '擁抱測試驅動',
        description: '在讓 AI 寫程式前，先寫好測試。這不僅是防護網，更是給 AI 最明確的指引，避免它產出看似正確卻無效的邏輯。',
        icon: <Leaf className="w-6 h-6 text-[#8B9A8B]" />
      },
      {
        step: '02',
        title: '構築安全邊界',
        description: '善用強型別與系統約束（Constraints）。與其事後費力糾正 AI，不如一開始就設定好界線，讓錯誤的程式碼根本無法成型。',
        icon: <Wind className="w-6 h-6 text-[#8B9A8B]" />
      },
      {
        step: '03',
        title: '依風險分配精力',
        description: '放下逐行審閱的執念。根據業務的「爆炸半徑」決定審查力度，將心力保留給最關鍵、影響深遠的核心系統。',
        icon: <Droplets className="w-6 h-6 text-[#8B9A8B]" />
      },
      {
        step: '04',
        title: '掌握中間環節',
        description: '熟悉全新的「監督者」角色。拆解任務給代理，並細心審視產出，維持多個 AI 協作時的整體和諧與架構優雅。',
        icon: <Lightbulb className="w-6 h-6 text-[#8B9A8B]" />
      }
    ]
  },
  pm: {
    id: 'pm',
    title: '產品經理',
    icon: <Lightbulb className="w-5 h-5" />,
    greeting: '角色的邊界正在消融，這讓我們靠得更近。',
    description: '產品經理與開發者的界線不再如以往分明。在這個嶄新的時代，我們需要更深入地參與技術環境，與 AI 代理及開發團隊建立共用的語言，成為全局的編排者。',
    insights: [
      {
        title: '擁抱開發工具',
        content: '許多優秀的產品經理開始在 Markdown 與開發環境中工作。當我們更貼近規格的源頭，就能更精準地引導 AI 代理理解業務需求。'
      },
      {
        title: '提供清晰的上下文',
        content: 'AI 代理需要極度明確的目標。傳統模糊的使用者故事（User Stories）已不足夠，我們需要提供結構化的狀態機與決策表，讓 AI 有所依循。'
      },
      {
        title: '戰略編排者',
        content: '當戰術性的開發決策逐漸由 AI 與工程師共同處理，產品經理將能釋放更多心力，專注於全局的戰略規劃與跨域協調。'
      }
    ],
    steps: [
      {
        step: '01',
        title: '走入開發環境',
        description: '嘗試在 Markdown 等開發者熟悉的工具中工作，與工程團隊和 AI 建立零距離的共用語言。',
        icon: <Code className="w-6 h-6 text-[#8B9A8B]" />
      },
      {
        step: '02',
        title: '淬鍊精確規格',
        description: '告別模糊的使用者故事。運用狀態機或決策表（Decision tables），給予 AI 代理清晰、無歧義的執行目標。',
        icon: <Leaf className="w-6 h-6 text-[#8B9A8B]" />
      },
      {
        step: '03',
        title: '專注戰略編排',
        description: '當戰術實作有了 AI 的輔助，請將目光放遠，專注於全局的商業價值與跨團隊的流暢協調。',
        icon: <Wind className="w-6 h-6 text-[#8B9A8B]" />
      },
      {
        step: '04',
        title: '打造邊界物件',
        description: '建立能讓 PM、開發者與 AI 都能看懂的「邊界物件（Boundary objects）」，消弭跨職能的認知落差，確保資訊不失真。',
        icon: <Layout className="w-6 h-6 text-[#8B9A8B]" />
      }
    ]
  },
  designer: {
    id: 'designer',
    title: '設計師',
    icon: <Layout className="w-5 h-5" />,
    greeting: '設計的影響力，將延伸至系統的每一個角落。',
    description: '隨著產品、開發與設計的融合，設計師的舞台不再侷限於畫布。我們將參與創造「邊界物件（Boundary objects）」，讓人類與 AI 都能理解設計的意圖與系統的限制。',
    insights: [
      {
        title: '設計系統的昇華',
        content: '設計系統將不再只是視覺規範，而是能被 AI 代理讀取與執行的語意層（Semantic layers）。讓 AI 成為貫徹設計一致性的好幫手。'
      },
      {
        title: '共用規格層',
        content: '參與制定清晰的規格。當設計理念能被精確地轉化為 AI 可理解的約束條件，設計的落地將變得前所未有的順暢。'
      },
      {
        title: '體驗的守護者',
        content: '當開發速度因 AI 而大幅提升，設計師更需要成為使用者體驗的守護者，確保快速迭代的過程中，依然保持產品的溫度與易用性。'
      }
    ],
    steps: [
      {
        step: '01',
        title: '構築語意系統',
        description: '讓設計系統超越純粹的視覺，成為 AI 能夠理解並執行的「語意層（Semantic layers）」，確保產出的一致性。',
        icon: <Lightbulb className="w-6 h-6 text-[#8B9A8B]" />
      },
      {
        step: '02',
        title: '建立溫柔約束',
        description: '與工程師合作，將設計理念轉化為系統的「約束條件」。告訴 AI 哪些體驗核心是不可被破壞的界線。',
        icon: <Leaf className="w-6 h-6 text-[#8B9A8B]" />
      },
      {
        step: '03',
        title: '守護體驗本質',
        description: '在 AI 帶來的極速迭代與龐大變更中保持清醒，確保每一次的系統演進，都依然符合人類的直覺與溫度。',
        icon: <Droplets className="w-6 h-6 text-[#8B9A8B]" />
      },
      {
        step: '04',
        title: '擁抱生成探索',
        description: '將 AI 視為擴展靈感的夥伴，快速生成多種體驗變體。用您獨特的設計品味，來做最終的裁奪與收斂。',
        icon: <Wind className="w-6 h-6 text-[#8B9A8B]" />
      }
    ]
  }
};

// --- 元件區 ---

const RoleButton = ({ active, onClick, icon, title }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-500 ease-out ${active
        ? 'bg-[#EAE7DF] text-[#4A554A] shadow-sm transform scale-105'
        : 'bg-transparent text-[#9CA3AF] hover:bg-[#F4F3F0]'
      }`}
  >
    {icon}
    <span className="font-medium tracking-wide">{title}</span>
  </button>
);

export default function App() {
  const [activeRole, setActiveRole] = useState('engineer');
  const role = rolesData[activeRole];

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#4A4A4A] font-sans selection:bg-[#EAE7DF] selection:text-[#4A554A]">
      {/* 導覽列 */}
      <nav className="px-8 py-6 flex items-center justify-between border-b border-[#F0EFEA]">
        <div className="flex items-center gap-2 text-[#6B726B]">
          <Leaf className="w-5 h-5" />
          <span className="font-serif tracking-widest text-sm text-[#8B9A8B]">WITH AI</span>
        </div>
        <div className="text-sm tracking-wider text-[#9CA3AF]">
          未來軟體工程指南
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16 md:py-24">

        {/* 開場白 (Hero Section) */}
        <header className="text-center mb-24 max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl font-serif text-[#333333] tracking-wide leading-tight">
            在變動的時代裡，<br className="hidden md:block" />找到平靜共生的節奏
          </h1>
          <p className="text-lg text-[#7A7A7A] leading-relaxed">
            人工智慧正在重塑我們打造軟體的方式。這份指南基於業界前瞻的洞察，
            為不同職能的你，輕柔地梳理出未來的道路。無需焦慮，讓我們一起優雅地適應。
          </p>
        </header>

        {/* 核心概念：角色切換區 */}
        <section className="mb-32">
          <div className="flex flex-col items-center">
            <h2 className="text-sm tracking-widest text-[#8B9A8B] mb-8 font-medium">請選擇您的角色</h2>
            <div className="flex flex-wrap justify-center gap-4 mb-12 p-2 bg-white rounded-full shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03)] border border-[#F0EFEA]">
              {Object.values(rolesData).map((r) => (
                <RoleButton
                  key={r.id}
                  active={activeRole === r.id}
                  onClick={() => setActiveRole(r.id)}
                  icon={r.icon}
                  title={r.title}
                />
              ))}
            </div>
          </div>

          {/* 角色內容展示 */}
          <div
            key={role.id} // 強制重新渲染以觸發動畫
            className="animate-fade-in-up bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_8px_30px_-4px_rgba(0,0,0,0.03)] border border-[#F0EFEA]"
          >
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-serif text-[#4A554A] mb-4">
                {role.greeting}
              </h3>
              <div className="text-[#6B7280] leading-relaxed mb-12 text-lg">
                <ParseContent text={role.description} />
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {role.insights.map((insight, idx) => (
                  <div key={idx} className="space-y-4">
                    <div className="w-10 h-10 rounded-full bg-[#FAFAF8] flex items-center justify-center text-[#8B9A8B] border border-[#F0EFEA]">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h4 className="font-medium text-[#333333] text-lg">{insight.title}</h4>
                    <div className="text-sm text-[#7A7A7A] leading-relaxed">
                      <ParseContent text={insight.content} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 實踐步驟區 */}
        <section key={`steps-section-${role.id}`} className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-[#333333] mb-4">專屬於{role.title}的實踐腳步</h2>
            <p className="text-[#7A7A7A]">四個平緩的階段，指引我們與 AI 建立信任與協作</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {role.steps.map((step, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-[2rem] bg-white border border-[#F0EFEA] hover:border-[#DEDCD5] transition-all duration-300 hover:shadow-sm flex flex-col justify-between"
              >
                <div className="mb-6 flex justify-between items-start">
                  <div className="w-12 h-12 rounded-2xl bg-[#FAFAF8] flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="text-3xl font-serif text-[#EBEBEB] group-hover:text-[#DEDCD5] transition-colors">
                    {step.step}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-[#4A554A] mb-3 group-hover:text-[#333333] transition-colors">
                    {step.title}
                  </h3>
                  <div className="text-[#7A7A7A] leading-relaxed text-sm relative z-0">
                    <ParseContent text={step.description} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* 頁尾 */}
      <footer className="mt-24 pb-12 text-center text-sm text-[#A3A3A3]">
        <p>基於 ThoughtWorks "The future of software engineering" 報告萃取</p>
        <p className="mt-2 font-serif italic text-[#C2C2C2]">Stay calm, and build the future.</p>
      </footer>

      {/* Tailwind 自訂動畫 */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}} />
    </div>
  );
}