
/**
 * Parses a Jupyter Notebook JSON object and returns a simplified list of cells.
 * @param {string | object} content - The raw notebook content (JSON string or object)
 * @returns {Array} List of normalized cells
 */
export const parseNotebook = (content) => {
    try {
        const notebook = typeof content === 'string' ? JSON.parse(content) : content;

        if (!notebook.cells || !Array.isArray(notebook.cells)) {
            throw new Error("Invalid notebook format: 'cells' array missing");
        }

        return notebook.cells.map((cell, index) => ({
            id: cell.id || `cell-${index}`,
            type: cell.cell_type,
            source: normalizeSource(cell.source),
            outputs: normalizeOutputs(cell.outputs),
            executionCount: cell.execution_count
        }));
    } catch (err) {
        console.error("Failed to parse notebook:", err);
        throw err;
    }
};

/**
 * Joins array of strings into a single string, or returns string as is.
 */
const normalizeSource = (source) => {
    if (Array.isArray(source)) {
        return source.join('');
    }
    return source || '';
};

/**
 * Processes output cells to extract text, images, or errors.
 */
const normalizeOutputs = (outputs) => {
    if (!outputs || !Array.isArray(outputs)) return [];

    return outputs.map(output => {
        // Handle stream output (stdout/stderr)
        if (output.output_type === 'stream') {
            return {
                type: 'text',
                name: output.name,
                text: normalizeSource(output.text)
            };
        }

        // Handle execute_result or display_data
        if (output.output_type === 'execute_result' || output.output_type === 'display_data') {
            const data = output.data || {};

            // Prioritize rich media
            if (data['image/png']) {
                return {
                    type: 'image',
                    mime: 'image/png',
                    data: data['image/png']
                };
            }
            if (data['image/jpeg']) {
                return {
                    type: 'image',
                    mime: 'image/jpeg',
                    data: data['image/jpeg']
                };
            }
            if (data['image/svg+xml']) {
                return {
                    type: 'image',
                    mime: 'image/svg+xml',
                    data: data['image/svg+xml']
                };
            }
            if (data['text/html']) {
                // Simple HTML support - explicit rendering needed later
                return {
                    type: 'html',
                    text: normalizeSource(data['text/html'])
                };
            }
            if (data['text/plain']) {
                return {
                    type: 'text',
                    text: normalizeSource(data['text/plain'])
                };
            }
        }

        // Handle errors
        if (output.output_type === 'error') {
            return {
                type: 'error',
                ename: output.ename,
                evalue: output.evalue,
                traceback: output.traceback || []
            };
        }

        return null;
    }).filter(Boolean);
};
