
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

const MarkdownCell = ({ source }) => {
    return (
        <div className="prose prose-slate max-w-none dark:prose-invert print:prose-sm mb-4">
            <ReactMarkdown
                children={source}
                remarkPlugins={[remarkGfm, remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                    // Customize link rendering if needed
                    a: ({ node, ...props }) => <a {...props} className="text-blue-600 hover:underline" />,
                }}
            />
        </div>
    );
};

export default MarkdownCell;
