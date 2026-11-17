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
