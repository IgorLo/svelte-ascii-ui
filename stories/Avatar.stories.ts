import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Avatar from '../src/lib/media/Avatar.svelte';

const meta = {
  title: 'Media/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: { name: 'Анна', size: 'm', decorative: false },
  argTypes: { size: { control: 'select', options: ['s', 'm', 'l'] }, src: { control: 'text' } },
  parameters: { docs: { description: { component: 'Pixel avatar with a first-letter fallback. Use decorative when the name is already present alongside the avatar.' } } },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Initial: Story = {};
export const Small: Story = { args: { size: 's' } };
export const Artwork: Story = { args: { size: 'l', src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><path fill="#ffaf7c" d="M0 0h8v8H0z"/><path fill="#181c19" d="M2 2h1v2H2zm3 0h1v2H5zM2 5h4v1H2z"/></svg>') } };
export const BrokenImage: Story = { args: { src: 'data:image/png;base64,AA==' } };
export const Initials: Story = { args: { name: 'Kim Lee', size: 'l', fallback: { initials: 'KL', background: '#9fdccd', color: '#21191e' } } };
