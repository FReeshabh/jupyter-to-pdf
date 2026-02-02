
import React from 'react';
import MarkdownCell from './Cell/MarkdownCell';
import CodeCell from './Cell/CodeCell';

const NotebookRenderer = ({ cells }) => {
    if (!cells || cells.length === 0) {
        return <div className="text-center text-gray-500 py-10">No cells to display</div>;
    }

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 bg-white shadow-sm min-h-screen">
            {cells.map((cell) => {
                if (cell.type === 'markdown') {
                    return <MarkdownCell key={cell.id} source={cell.source} />;
                }
                if (cell.type === 'code') {
                    return (
                        <CodeCell
                            key={cell.id}
                            source={cell.source}
                            outputs={cell.outputs}
                            executionCount={cell.executionCount}
                        />
                    );
                }
                return null;
            })}
        </div>
    );
};

export default NotebookRenderer;
