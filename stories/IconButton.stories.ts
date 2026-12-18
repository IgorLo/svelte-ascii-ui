import { iconPaths } from '../src/lib/icons/pixelarticons';
import type { Meta,StoryObj } from '@storybook/svelte-vite';import IconButton from '../src/lib/IconButton.svelte';
const meta={title:'Actions/IconButton',component:IconButton,tags:['autodocs'],args:{label:'Закрыть',icon:'close',size:'m',disabled:false,loading:false},argTypes:{icon:{control:'select',options:Object.keys(iconPaths)},size:{control:'select',options:['s', 'm', 'l']},variant:{control:'select',options:['default','primary','danger']},children:{control:false}}} satisfies Meta<typeof IconButton>;export default meta;type Story=StoryObj<typeof meta>;export const Playground:Story={};export const Small:Story={args:{size:'s'}};export const Disabled:Story={args:{disabled:true}};export const Loading:Story={args:{loading:true}};

export const Large: Story = { args: { size: 'l' } };
