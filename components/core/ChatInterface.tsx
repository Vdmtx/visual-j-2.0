


import React, { useRef, useEffect } from 'react';
import { GeneratedContent } from '../../types';
import { VISUAL_JA_COLORS } from '../../constants'; // Updated import
import ImageDisplay from '../common/ImageDisplay';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ChatInterfaceProps {
  history: GeneratedContent[];
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ history }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6" style={{ backgroundColor: VISUAL_JA_COLORS.secondary }}>
      {history.map((item) => (
        <div key={item.id} className="mb-6 flex flex-col items-start">
          <div className="flex items-center text-sm mb-2" style={{ color: VISUAL_JA_COLORS.primary }}>
            <span className="font-bold mr-2">Visual Já Nexus:</span>
            <span className="text-xs opacity-70" style={{ color: VISUAL_JA_COLORS.textSecondary }}>{item.timestamp.toLocaleTimeString()}</span>
          </div>
          <div
            className={`p-4 rounded-lg shadow-md ${item.isError ? 'bg-red-700' : ''}`}
            style={{ backgroundColor: item.isError ? '' : VISUAL_JA_COLORS.tertiary }}
          >
            {item.type === 'text' && (
              <>
                <div className="prose prose-invert max-w-none" style={{ color: VISUAL_JA_COLORS.textPrimary }}>
                  <Markdown remarkPlugins={[remarkGfm]}>
                    {item.content}
                  </Markdown>
                </div>
                {item.groundingUrls && item.groundingUrls.length > 0 && (
                  <div className="mt-4 pt-2 border-t" style={{ borderColor: VISUAL_JA_COLORS.border }}>
                    <p className="font-semibold text-sm mb-1" style={{ color: VISUAL_JA_COLORS.primary }}>Fontes:</p>
                    <ul className="list-disc list-inside text-xs" style={{ color: VISUAL_JA_COLORS.textSecondary }}>
                      {item.groundingUrls.map((link, index) => (
                        <li key={index} className="truncate">
                          <a
                            href={link.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                            style={{ color: VISUAL_JA_COLORS.primary }}
                            title={link.title || link.uri}
                          >
                            {link.title || new URL(link.uri).hostname + new URL(link.uri).pathname}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
            {item.type === 'image' && (
              <ImageDisplay src={item.content} alt={item.prompt} className="max-w-xs md:max-w-sm lg:max-w-md" />
            )}
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatInterface;