import type { JSONContent } from '@tiptap/core';

/** Stable envelope; applications own storage and the meaning of image URLs. */
export type RichTextDocument = { version: 1; document: JSONContent };
export type RichTextImage = { src: string; alt?: string };
export type RichTextLabels = { formatting: string; bold: string; italic: string; heading: string; quote: string; bulletList: string; orderedList: string; addImages: string; link: string; applyLink: string; removeLink: string; imageError: string;
  undo?: string; redo?: string; moveUp?: string; moveDown?: string; previewImage?: string; removeImage?: string;
  dragImage?: string; close?: string; caption?: string; invalidLink?: string;
};

export const emptyRichTextDocument = (): RichTextDocument => ({
  version: 1,
  document: { type: 'doc', content: [{ type: 'paragraph' }] },
});
