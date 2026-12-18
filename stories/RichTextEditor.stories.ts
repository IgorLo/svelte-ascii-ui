import type { Meta, StoryObj } from '@storybook/svelte-vite';
import RichTextEditor from '../src/lib/content/RichTextEditor.svelte';

const meta = {
  title: 'Content/RichTextEditor', component: RichTextEditor, tags: ['autodocs'],
  args: {
    onImages: async (files: File[]) => Promise.all(files.map(async (file) => ({
      src: await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
      }),
      alt: file.name,
    }))),
  },
} satisfies Meta<typeof RichTextEditor>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Compact: Story = {
  args: {
    toolbar: 'compact',
    value: { version: 1, document: { type: 'doc', content: [
      { type: 'paragraph', content: [{ type: 'text', text: 'Select a word and try the formatting commands.' }] },
      { type: 'figureImage', attrs: {
        src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="240" viewBox="0 0 64 24" shape-rendering="crispEdges"><path fill="#554562" d="M0 0h64v24H0z"/><path fill="#ffb28a" d="M14 4h6v1h1v1h1v6h-1v1h-1v1h-6v-1h-1v-1h-1V6h1V5h1z"/><path fill="#1d2332" d="M0 18h6v-2h10v2h5v-1h8v-2h3v-2h2v-2h3v-2h6v2h4v3h4v2h7v-2h6v10H0z"/></svg>'),
        alt: 'Pixel sunset',
      }, content: [{ type: 'text', text: 'Sunset in the hills' }] },
      { type: 'paragraph', content: [{ type: 'text', text: 'Add your own photo or edit the caption.' }] },
    ] } },
  },
};
