import React, { useRef, useEffect } from 'react';
import {
    Bold, Italic, Underline, Strikethrough, List, ListOrdered,
    Heading1, Heading2, AlignLeft, AlignCenter, AlignRight,
    Link as LinkIcon, Image as ImageIcon, Code, Quote
} from 'lucide-react';

const WysiwygEditor = ({ value = '', onChange, label, placeholder }) => {
    const editorRef = useRef(null);
    const isUpdatingRef = useRef(false);

    // Initialize editor content
    useEffect(() => {
        if (editorRef.current && !isUpdatingRef.current) {
            if (editorRef.current.innerHTML !== value) {
                editorRef.current.innerHTML = value || '';
            }
        }
    }, [value]);

    // Handle content changes
    const handleInput = () => {
        if (editorRef.current && !isUpdatingRef.current) {
            const html = editorRef.current.innerHTML;
            onChange({ target: { value: html } });
        }
    };

    // Execute formatting command
    const execCommand = (command, value = null) => {
        document.execCommand(command, false, value);
        editorRef.current?.focus();
        handleInput();
    };

    // Format buttons configuration
    const formatButtons = [
        {
            icon: Bold,
            label: 'Bold',
            command: 'bold',
            shortcut: 'Ctrl+B'
        },
        {
            icon: Italic,
            label: 'Italic',
            command: 'italic',
            shortcut: 'Ctrl+I'
        },
        {
            icon: Underline,
            label: 'Underline',
            command: 'underline',
            shortcut: 'Ctrl+U'
        },
        {
            icon: Strikethrough,
            label: 'Strikethrough',
            command: 'strikeThrough'
        },
        'divider',
        {
            icon: Heading1,
            label: 'Heading 1',
            command: 'formatBlock',
            value: '<h1>'
        },
        {
            icon: Heading2,
            label: 'Heading 2',
            command: 'formatBlock',
            value: '<h2>'
        },
        'divider',
        {
            icon: List,
            label: 'Bullet List',
            command: 'insertUnorderedList'
        },
        {
            icon: ListOrdered,
            label: 'Numbered List',
            command: 'insertOrderedList'
        },
        'divider',
        {
            icon: AlignLeft,
            label: 'Align Left',
            command: 'justifyLeft'
        },
        {
            icon: AlignCenter,
            label: 'Align Center',
            command: 'justifyCenter'
        },
        {
            icon: AlignRight,
            label: 'Align Right',
            command: 'justifyRight'
        },
        'divider',
        {
            icon: Quote,
            label: 'Blockquote',
            command: 'formatBlock',
            value: '<blockquote>'
        },
        {
            icon: Code,
            label: 'Code Block',
            command: 'formatBlock',
            value: '<pre>'
        }
    ];

    // Handle link insertion
    const insertLink = () => {
        const url = prompt('Enter URL:');
        if (url) {
            execCommand('createLink', url);
        }
    };

    // Handle image insertion
    const insertImage = () => {
        const url = prompt('Enter image URL:');
        if (url) {
            execCommand('insertImage', url);
        }
    };

    // Handle color change
    const changeColor = (type) => {
        const color = prompt(`Enter ${type} color (hex, rgb, or name):`);
        if (color) {
            execCommand(type === 'text' ? 'foreColor' : 'backColor', color);
        }
    };

    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-sm font-semibold text-gray-700">
                    {label}
                </label>
            )}

            {/* Toolbar */}
            <div className="bg-gray-50 border border-gray-300 rounded-t-lg p-2 flex items-center gap-1 flex-wrap">
                {formatButtons.map((button, index) => {
                    if (button === 'divider') {
                        return <div key={`divider-${index}`} className="w-px h-6 bg-gray-300 mx-1" />;
                    }

                    return (
                        <button
                            key={index}
                            type="button"
                            onClick={() => execCommand(button.command, button.value)}
                            title={`${button.label}${button.shortcut ? ` (${button.shortcut})` : ''}`}
                            className="p-2 hover:bg-gray-200 rounded transition-colors"
                        >
                            <button.icon className="w-4 h-4 text-gray-700" />
                        </button>
                    );
                })}

                {/* Special buttons */}
                <div className="w-px h-6 bg-gray-300 mx-1" />
                <button
                    type="button"
                    onClick={insertLink}
                    title="Insert Link"
                    className="p-2 hover:bg-gray-200 rounded transition-colors"
                >
                    <LinkIcon className="w-4 h-4 text-gray-700" />
                </button>
                <button
                    type="button"
                    onClick={insertImage}
                    title="Insert Image"
                    className="p-2 hover:bg-gray-200 rounded transition-colors"
                >
                    <ImageIcon className="w-4 h-4 text-gray-700" />
                </button>

                {/* Color buttons */}
                <div className="w-px h-6 bg-gray-300 mx-1" />
                <button
                    type="button"
                    onClick={() => changeColor('text')}
                    title="Text Color"
                    className="px-3 py-1.5 text-xs font-medium bg-gray-200 hover:bg-gray-300 rounded transition-colors"
                >
                    A
                </button>
                <button
                    type="button"
                    onClick={() => changeColor('background')}
                    title="Background Color"
                    className="px-3 py-1.5 text-xs font-medium bg-yellow-200 hover:bg-yellow-300 rounded transition-colors"
                >
                    BG
                </button>
            </div>

            {/* Editor Area */}
            <div
                ref={editorRef}
                contentEditable
                onInput={handleInput}
                className="wysiwyg-editor border border-gray-300 rounded-b-lg p-4 min-h-[250px] bg-white focus:outline-none focus:ring-2 focus:ring-[#F57C00] overflow-auto"
                style={{ maxHeight: '500px' }}
                suppressContentEditableWarning
            />

            {/* Help Text */}
            <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded border border-gray-200">
                <p className="font-semibold mb-1">💡 Rich Text Editor Features:</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    <span>✓ Bold, Italic, Underline</span>
                    <span>✓ Headings & Formatting</span>
                    <span>✓ Lists & Alignment</span>
                    <span>✓ Links & Images</span>
                    <span>✓ Colors & Highlights</span>
                    <span>✓ Blockquotes & Code</span>
                </div>
                <p className="mt-2 text-gray-600">Use the toolbar above to format your content. Ctrl+Z for undo!</p>
            </div>

            {/* Styles */}
            <style>{`
                .wysiwyg-editor:empty:before {
                    content: attr(data-placeholder);
                    color: #9CA3AF;
                }

                .wysiwyg-editor h1 {
                    font-size: 2rem;
                    font-weight: 700;
                    margin: 1rem 0 0.75rem;
                    color: #0B3C5D;
                }

                .wysiwyg-editor h2 {
                    font-size: 1.5rem;
                    font-weight: 600;
                    margin: 0.875rem 0 0.625rem;
                    color: #0B3C5D;
                }

                .wysiwyg-editor h3 {
                    font-size: 1.25rem;
                    font-weight: 600;
                    margin: 0.75rem 0 0.5rem;
                    color: #1F2937;
                }

                .wysiwyg-editor p {
                    margin-bottom: 0.75rem;
                    line-height: 1.625;
                }

                .wysiwyg-editor strong {
                    font-weight: 700;
                }

                .wysiwyg-editor em {
                    font-style: italic;
                }

                .wysiwyg-editor u {
                    text-decoration: underline;
                }

                .wysiwyg-editor ul,
                .wysiwyg-editor ol {
                    margin-left: 1.5rem;
                    margin-bottom: 0.75rem;
                    padding-left: 0.5rem;
                }

                .wysiwyg-editor ul {
                    list-style-type: disc;
                }

                .wysiwyg-editor ol {
                    list-style-type: decimal;
                }

                .wysiwyg-editor li {
                    margin-bottom: 0.25rem;
                }

                .wysiwyg-editor blockquote {
                    border-left: 4px solid #F57C00;
                    padding-left: 1rem;
                    margin: 1rem 0;
                    color: #6B7280;
                    font-style: italic;
                }

                .wysiwyg-editor pre {
                    background-color: #F9FAFB;
                    border: 1px solid #E5E7EB;
                    border-radius: 0.5rem;
                    padding: 1rem;
                    margin: 1rem 0;
                    overflow-x: auto;
                    font-family: 'Courier New', monospace;
                }

                .wysiwyg-editor a {
                    color: #F57C00;
                    text-decoration: underline;
                }

                .wysiwyg-editor img {
                    max-width: 100%;
                    height: auto;
                    border-radius: 0.5rem;
                    margin: 1rem 0;
                }
            `}</style>
        </div>
    );
};

export default WysiwygEditor;
