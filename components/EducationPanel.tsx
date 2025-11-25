import React, { useState } from 'react';
import { BookOpen, MessageSquare, Loader2, Send } from 'lucide-react';
import { ChatMessage } from '../types';
import { generateTutorResponse } from '../services/geminiService';

const EducationPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'theory' | 'ai'>('theory');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '你好！我是你的旋转机械动力学助教。关于轴承轨迹、进动或振动分析，有什么可以帮你的吗？' }
  ]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await generateTutorResponse(input);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: '抱歉，AI助教暂时无法回答，请检查API Key设置。', isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-[600px] md:h-auto">
      {/* Tabs */}
      <div className="flex border-b border-slate-100">
        <button
          onClick={() => setActiveTab('theory')}
          className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${
            activeTab === 'theory' 
              ? 'border-indigo-500 text-indigo-600' 
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          原理教学
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${
            activeTab === 'ai' 
              ? 'border-indigo-500 text-indigo-600' 
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          AI 助教
        </button>
      </div>

      <div className="flex-1 overflow-hidden relative">
        {/* Theory Content */}
        {activeTab === 'theory' && (
          <div className="p-6 overflow-y-auto h-full space-y-6 text-slate-700 leading-relaxed">
            <section>
              <h3 className="text-lg font-bold text-slate-900 mb-2">如何观察正反进动？</h3>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm mb-4">
                  <p className="mb-2">请观察图中背景上的虚线圆和移动的小点：</p>
                  <ul className="list-disc pl-5 space-y-1">
                      <li>
                          <span className="text-green-600 font-bold">绿色小点 (正进动)</span>：沿 <strong>逆时针</strong> 方向旋转，与转子转向相同。
                      </li>
                      <li>
                          <span className="text-red-600 font-bold">红色小点 (反进动)</span>：沿 <strong>顺时针</strong> 方向旋转，与转子转向相反。
                      </li>
                  </ul>
                  <p className="mt-2 text-xs text-slate-500">注：图中最外圈的灰色箭头代表转子自转方向 ($\omega$)。</p>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2">作图步骤与叠加原理</h3>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 space-y-3 text-sm">
                <p>
                  <strong className="text-blue-800">步骤 1：</strong> 画一个半径为 <code className="bg-blue-100 px-1 rounded">R_forward</code> 的圆，让它沿着转子旋转方向转（<span className="text-green-600 font-bold">正进动</span>）。
                </p>
                <p>
                  <strong className="text-blue-800">步骤 2：</strong> 画一个半径为 <code className="bg-blue-100 px-1 rounded">R_backward</code> 的圆，让它逆着转子旋转方向转（<span className="text-red-600 font-bold">反进动</span>）。
                </p>
                <div className="mt-2 pt-2 border-t border-blue-200">
                  <strong className="text-blue-800 block mb-1">叠加验证：</strong>
                  <ul className="list-disc pl-5 space-y-1 text-slate-700">
                    <li>
                      当正向矢量和反向矢量方向<strong>相同</strong>时，幅值相加：
                      <div className="my-1 font-mono text-xs bg-white p-1 rounded border border-blue-100 text-center">
                         {'R_fwd + R_bwd = A (椭圆长轴)'}
                      </div>
                    </li>
                    <li>
                      当正向矢量和反向矢量方向<strong>相反</strong>时，幅值相减：
                      <div className="my-1 font-mono text-xs bg-white p-1 rounded border border-blue-100 text-center">
                         {'| R_fwd - R_bwd | = B (椭圆短轴)'}
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-bold text-slate-900 mb-2">正进动与反进动是怎么来的？</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-bold text-green-700 mb-1">正进动 (Forward Precession)</h4>
                  <p>
                    <strong>来源：</strong> 主要是由<strong>不平衡力 (Unbalance)</strong> 或 <strong>流体激振 (Fluid Excitation)</strong> 引起的。
                  </p>
                  <p className="mt-1 text-slate-500">
                    就像你甩动一个系着绳子的球，离心力始终向外，方向随转子一起旋转。这种随轴同步旋转的力主要激发正进动分量。
                  </p>
                </div>
                
                <div>
                  <h4 className="font-bold text-red-700 mb-1">反进动 (Backward Precession)</h4>
                  <p>
                    <strong>来源：</strong> 通常由 <strong>动静碰磨 (Rubbing)</strong> 或某些特殊的 <strong>结构共振</strong> 引起。
                  </p>
                  <p className="mt-1 text-slate-500">
                    当旋转的轴接触到静止的定子时，摩擦力会产生一个反向的切向力，试图让轴沿着相反方向“滚”动（类似齿轮啮合）。如果这个反向驱动力够大，就会产生显著的反进动分量。
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* AI Chat Content */}
        {activeTab === 'ai' && (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-lg text-sm ${
                    msg.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-br-none' 
                      : 'bg-slate-100 text-slate-800 rounded-bl-none'
                  } ${msg.isError ? 'bg-red-50 text-red-600 border border-red-100' : ''}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 p-3 rounded-lg rounded-bl-none flex items-center gap-2 text-slate-500 text-sm">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    正在思考...
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-slate-100 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="问问AI：什么是半速涡动？"
                  className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EducationPanel;