
import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

const CodeCell = ({ source, outputs, executionCount }) => {
    return (
        <div className="flex flex-col gap-2 mb-4 print-break-inside-avoid">
            {/* Input Area */}
            <div className="flex gap-2 group">
                <div className="w-16 flex-shrink-0 text-right font-mono text-xs text-slate-400 select-none pt-2">
                    In [{executionCount || ' '}]:
                </div>
                <div className="flex-grow min-w-0 bg-slate-50 border border-slate-200 rounded-md overflow-hidden">
                    <SyntaxHighlighter
                        language="python"
                        style={oneLight}
                        customStyle={{ margin: 0, padding: '0.75rem', background: 'transparent' }}
                        wrapLongLines={true}
                    >
                        {source}
                    </SyntaxHighlighter>
                </div>
            </div>

            {/* Output Area */}
            {outputs.map((output, idx) => (
                <div key={idx} className="flex gap-2">
                    {output.executionCount ? (
                        <div className="w-16 flex-shrink-0 text-right font-mono text-xs text-red-500 select-none pt-1">
                            Out[{output.executionCount}]:
                        </div>
                    ) : (
                        <div className="w-16 flex-shrink-0"></div>
                    )}

                    <div className="flex-grow min-w-0 overflow-x-auto">
                        {output.type === 'text' && (
                            <pre className="font-mono text-sm whitespace-pre-wrap text-slate-800">
                                {output.text}
                            </pre>
                        )}

                        {output.type === 'image' && (
                            <img
                                src={`data:${output.mime};base64,${output.data}`}
                                alt="Cell output"
                                className="max-w-full h-auto my-2"
                            />
                        )}

                        {output.type === 'html' && (
                            <div
                                className="prose prose-sm max-w-none"
                                dangerouslySetInnerHTML={{ __html: output.text }}
                            />
                        )}

                        {output.type === 'error' && (
                            <div className="text-red-600 font-mono text-sm whitespace-pre-wrap bg-red-50 p-2 rounded">
                                <div className="font-bold">{output.ename}</div>
                                <div>{output.evalue}</div>
                                <div className="mt-2 text-xs opacity-80">
                                    {output.traceback.join('\n')}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CodeCell;
