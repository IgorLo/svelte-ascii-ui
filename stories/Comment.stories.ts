import type { Meta, StoryObj } from '@storybook/svelte-vite';
import CommentExample from './CommentExample.svelte';

const meta = {
  title: 'Content/Comment',
  component: CommentExample,
  tags: ['autodocs'],
  args: {
    author: 'Маша',
    time: '13:10',
    text: 'Утром я нашла такие же следы у дома.',
    size: 'm',
    highlighted: false
  },
  argTypes: { size: { control: 'select', options: ['s', 'm', 'l'] } }
} satisfies Meta<typeof CommentExample>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Reply: Story = {
  args: { quote: { author: 'Лев', text: 'Видели следы на снегу?', href: '#source' } }
};
export const DeletedSource: Story = { args: { quote: { text: 'Комментарий удалён' }, size: 's' } };
export const NewReply: Story = { args: { ...Reply.args, highlighted: true, size: 'l' } };
