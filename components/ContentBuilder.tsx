"use client";

import { useState } from 'react';
import { FaPlus, FaTrash, FaGripVertical, FaImage, FaAlignLeft, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import RichTextEditor from './RichTextEditor';
import ImageUpload from './ImageUpload';
import { ContentBlock } from '@/lib/supabase';
import { getImageUrl, sanitizeImageUrl } from '@/lib/images';

interface ContentBuilderProps {
  blocks: ContentBlock[];
  onChange: (blocks: ContentBlock[]) => void;
  slug: string;
}

export default function ContentBuilder({ blocks, onChange, slug }: ContentBuilderProps) {
  const [expandedBlocks, setExpandedBlocks] = useState<Set<string>>(new Set());

  const toggleBlock = (id: string) => {
    setExpandedBlocks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const addBlock = (type: 'image' | 'text') => {
    const newBlock: ContentBlock = {
      id: `block-${Date.now()}-${Math.random()}`,
      type,
      content: '',
      contentHr: type === 'text' ? '' : undefined,
    };
    onChange([...blocks, newBlock]);
    setExpandedBlocks(prev => new Set([...prev, newBlock.id]));
  };

  const updateBlock = (id: string, updates: Partial<ContentBlock>) => {
    console.log('[ContentBuilder] Updating block:', id, 'with:', updates);
    const updatedBlocks = blocks.map(block => {
      if (block.id === id) {
        console.log('[ContentBuilder] OLD block:', block);
        const updated = { ...block, ...updates };
        console.log('[ContentBuilder] NEW block:', updated);
        return updated;
      }
      return block;
    });
    console.log('[ContentBuilder] ALL Updated blocks:', updatedBlocks);
    onChange(updatedBlocks);
  };

  const deleteBlock = (id: string) => {
    onChange(blocks.filter(block => block.id !== id));
    setExpandedBlocks(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    const newBlocks = [...blocks];
    const newIndex = direction === 'up' ? index - 1 : index + 1;

    if (newIndex < 0 || newIndex >= blocks.length) return;

    [newBlocks[index], newBlocks[newIndex]] = [newBlocks[newIndex], newBlocks[index]];
    onChange(newBlocks);
  };

  return (
    <div className="space-y-4">
      {/* Add Buttons */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => addBlock('image')}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-sm hover:bg-gray-100 transition-colors"
        >
          <FaImage />
          Add Image Block
        </button>
        <button
          type="button"
          onClick={() => addBlock('text')}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-sm hover:bg-gray-100 transition-colors"
        >
          <FaAlignLeft />
          Add Text Block
        </button>
      </div>

      {/* Blocks List */}
      {blocks.length === 0 ? (
        <div className="border border-dashed border-gray-300 p-8 text-center text-gray-500 text-sm">
          No content blocks yet. Add an image or text block to get started.
        </div>
      ) : (
        <div className="space-y-3">
          {blocks.map((block, index) => (
            <div
              key={block.id}
              className="border border-gray-300 bg-white"
            >
              {/* Block Header */}
              <div className="flex items-center gap-2 p-3 bg-gray-50 border-b border-gray-300">
                <FaGripVertical className="text-gray-400" />
                <div className="flex items-center gap-2 flex-1">
                  {block.type === 'image' ? (
                    <FaImage className="text-blue-600" />
                  ) : (
                    <FaAlignLeft className="text-green-600" />
                  )}
                  <span className="text-sm font-medium">
                    {block.type === 'image' ? 'Image Block' : 'Text Block'} #{index + 1}
                  </span>
                  {block.type === 'image' && block.content && (
                    <span className="text-xs text-gray-500">
                      (Image uploaded)
                    </span>
                  )}
                </div>

                {/* Move Buttons */}
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => moveBlock(index, 'up')}
                    disabled={index === 0}
                    className="p-2 text-gray-600 hover:bg-gray-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Move up"
                  >
                    <FaArrowUp size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveBlock(index, 'down')}
                    disabled={index === blocks.length - 1}
                    className="p-2 text-gray-600 hover:bg-gray-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Move down"
                  >
                    <FaArrowDown size={12} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleBlock(block.id)}
                  className="px-3 py-1 text-xs border border-gray-300 hover:bg-gray-100 transition-colors"
                >
                  {expandedBlocks.has(block.id) ? 'Collapse' : 'Edit'}
                </button>
                <button
                  type="button"
                  onClick={() => deleteBlock(block.id)}
                  className="p-2 text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete block"
                >
                  <FaTrash size={14} />
                </button>
              </div>

              {/* Block Content */}
              {expandedBlocks.has(block.id) && (
                <div className="p-4">
                  {block.type === 'image' ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm mb-2">Upload Image</label>
                        <ImageUpload
                          images={block.content ? [sanitizeImageUrl(block.content)] : []}
                          onChange={(images) => {
                            console.log(`[ContentBuilder] ImageUpload onChange for block ${block.id}:`, images);
                            const sanitizedUrl = sanitizeImageUrl(images[0] || '');
                            console.log(`[ContentBuilder] Sanitized URL for block ${block.id}:`, sanitizedUrl);
                            updateBlock(block.id, { content: sanitizedUrl });
                          }}
                          slug={slug}
                          maxImages={1}
                        />
                      </div>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm mb-2">Caption (Croatian) - Optional</label>
                          <input
                            type="text"
                            value={block.captionHr || ''}
                            onChange={(e) => updateBlock(block.id, { captionHr: e.target.value })}
                            placeholder="Unesite opis slike na hrvatskom..."
                            className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black"
                          />
                        </div>
                        <div>
                          <label className="block text-sm mb-2">Caption (English) - Optional</label>
                          <input
                            type="text"
                            value={block.caption || ''}
                            onChange={(e) => updateBlock(block.id, { caption: e.target.value })}
                            placeholder="Enter image caption in English..."
                            className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm mb-2 font-medium">Croatian Version</label>
                        <RichTextEditor
                          key={`editor-${block.id}-hr`}
                          content={block.contentHr || ''}
                          onChange={(newContent) => updateBlock(block.id, { contentHr: newContent })}
                          placeholder="Napišite sadržaj na hrvatskom..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-2 font-medium">English Version</label>
                        <RichTextEditor
                          key={`editor-${block.id}-en`}
                          content={block.content}
                          onChange={(newContent) => updateBlock(block.id, { content: newContent })}
                          placeholder="Write text content in English..."
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Block Preview (when collapsed) */}
              {!expandedBlocks.has(block.id) && (
                <div className="p-4">
                  {block.type === 'image' ? (
                    block.content ? (
                      <div>
                        <img
                          src={getImageUrl(block.content)}
                          alt=""
                          className="max-h-32 object-contain"
                          onError={(e) => {
                            console.error('[ContentBuilder] Image load error:', block.content);
                            console.error('[ContentBuilder] Transformed URL:', getImageUrl(block.content));
                          }}
                          onLoad={() => {
                            console.log('[ContentBuilder] Image loaded successfully:', getImageUrl(block.content));
                          }}
                        />
                        <div className="text-xs text-gray-400 mt-1 break-all">
                          {getImageUrl(block.content).substring(0, 80)}...
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm text-gray-500 italic">
                        No image uploaded (content is: {JSON.stringify(block.content)})
                      </div>
                    )
                  ) : (
                    <div
                      className="text-sm text-gray-600 line-clamp-6"
                      dangerouslySetInnerHTML={{ __html: block.contentHr || block.content || '<em class="text-gray-400">No content</em>' }}
                    />
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {blocks.length > 0 && (
        <div className="text-xs text-gray-500 text-center pt-2">
          {blocks.length} block{blocks.length !== 1 ? 's' : ''} •
          {blocks.filter(b => b.type === 'image').length} image{blocks.filter(b => b.type === 'image').length !== 1 ? 's' : ''},
          {blocks.filter(b => b.type === 'text').length} text block{blocks.filter(b => b.type === 'text').length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
}
