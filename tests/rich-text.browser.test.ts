import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/svelte';
import { userEvent } from 'vitest/browser';
import { RichTextEditor } from '../src/lib';

afterEach(cleanup);

test('an author can edit a paragraph and receive a versioned document', async () => {
  const onChange = vi.fn();
  render(RichTextEditor, { onChange });
  const editor = screen.getByRole('textbox', { name: 'Post body' });
  await userEvent.click(editor);
  await userEvent.keyboard('First paragraph');
  await expect.poll(() => onChange.mock.calls.at(-1)?.[0]?.document?.content?.[0]?.content?.[0]?.text).toBe('First paragraph');
  expect(onChange.mock.calls.at(-1)?.[0].version).toBe(1);
});

test('two editors have independent link fields', () => {
  render(RichTextEditor);
  render(RichTextEditor);
  const fields = screen.getAllByLabelText('Link') as HTMLInputElement[];
  expect(fields).toHaveLength(2);
  expect(fields[0]?.id).not.toBe(fields[1]?.id);
});

test('delayed image processing preserves the insertion position when the cursor moves', async () => {
  let finish!: (images: { src: string }[]) => void;
  const pending = new Promise<{ src: string }[]>((resolve) => { finish = resolve; });
  const view = render(RichTextEditor, {
    value: { version: 1, document: { type: 'doc', content: [
      { type: 'paragraph', content: [{ type: 'text', text: 'First paragraph' }] },
      { type: 'paragraph', content: [{ type: 'text', text: 'Second paragraph' }] },
    ] } },
    onImages: () => pending,
  });
  const editor = screen.getByRole('textbox', { name: 'Post body' });
  const first = editor.querySelector('p')!;
  const range = document.createRange();
  range.selectNodeContents(first); range.collapse(false);
  const selection = window.getSelection()!;
  selection.removeAllRanges(); selection.addRange(range);
  first.dispatchEvent(new Event('mouseup', { bubbles: true }));
  const input = view.container.querySelector('input[type=file]') as HTMLInputElement;
  await userEvent.upload(input, new File(['image'], 'image.png', { type: 'image/png' }));
  await userEvent.click(editor.querySelectorAll('p')[1]!);
  finish([{ src: 'data:image/webp;base64,AA==' }]);
  await expect.poll(() => editor.querySelectorAll('figure').length).toBe(1);
  const blocks = Array.from(editor.children).map((child) => child.tagName);
  expect(blocks.indexOf('FIGURE')).toBeLessThan(blocks.lastIndexOf('P'));
});

test('dropping a file inserts it at the drop point rather than the old caret', async () => {
  render(RichTextEditor, {
    value: { version: 1, document: { type: 'doc', content: [
      { type: 'paragraph', content: [{ type: 'text', text: 'First paragraph' }] },
      { type: 'paragraph', content: [{ type: 'text', text: 'Second paragraph' }] },
    ] } },
    onImages: async () => [{ src: 'data:image/webp;base64,AA==' }],
  });
  const editor = screen.getByRole('textbox', { name: 'Post body' });
  await userEvent.click(editor.querySelector('p')!);
  const target = editor.querySelectorAll('p')[1]!;
  const rect = target.getBoundingClientRect();
  const transfer = new DataTransfer();
  transfer.items.add(new File(['image'], 'image.png', { type: 'image/png' }));
  target.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: transfer, clientX: rect.left + 10, clientY: rect.top + rect.height / 2 }));
  await expect.poll(() => editor.querySelectorAll('figure').length).toBe(1);
  const blocks = Array.from(editor.children);
  expect(blocks.findIndex((item) => item.textContent?.includes('First paragraph'))).toBeLessThan(blocks.findIndex((item) => item.tagName === 'FIGURE'));
});
