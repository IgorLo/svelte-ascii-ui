import { afterEach, expect, test } from 'vitest';
import { cleanup, render, screen } from '@testing-library/svelte';
import Avatar from '../src/lib/media/Avatar.svelte';
import Button from '../src/lib/Button.svelte';
import Icon from '../src/lib/Icon.svelte';
import '../src/lib/theme.css';

afterEach(cleanup);

test('avatar keeps one accessible name, falls back on failure and retries a changed source', async () => {
  const view = render(Avatar, { name: ' Анна', src: 'data:image/png;base64,AA==' });
  const avatar = screen.getByRole('img', { name: 'Анна' });
  await expect.poll(() => avatar.querySelector('img')).toBeNull();
  expect(avatar.textContent?.trim()).toBe('А');
  expect(getComputedStyle(avatar).clipPath).toContain('polygon');
  await view.rerender({ src: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>', decorative: true });
  expect(avatar.querySelector('img')).not.toBeNull();
  expect(screen.queryByRole('img')).toBeNull();
});

test('raised styling is opt-in and does not add depth to disabled controls', async () => {
  const view = render(Button, { label: 'Save', variant: 'primary' });
  const button = screen.getByRole('button');
  button.parentElement?.classList.add('ascii-theme');
  expect(getComputedStyle(button, '::before').boxShadow).toBe('none');
  await view.rerender({ raised: true });
  expect(getComputedStyle(button, '::before').boxShadow).toContain('3px');
  const face = getComputedStyle(button, '::before').backgroundColor;
  expect(face).not.toBe('rgba(0, 0, 0, 0)');
  button.focus();
  expect(getComputedStyle(button, '::before').backgroundColor).toBe(face);
  await view.rerender({ disabled: true });
  expect(getComputedStyle(button, '::before').boxShadow).toBe('none');
});

test('editor icons use a crisp grid with mirrored directional pairs', async () => {
  const view = render(Icon, { name: 'undo', label: 'History' });
  const svg = screen.getByRole('img');
  const path = () => svg.querySelector('path');
  const undo = path()?.getAttribute('d');
  expect(svg.getAttribute('viewBox')).toBe('0 0 12 12');
  await view.rerender({ name: 'redo' });
  expect(path()?.getAttribute('d')).toBe(undo);
  expect(path()?.getAttribute('transform')).toContain('scale(-1 1)');
  await view.rerender({ name: 'info' });
  expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
  expect(path()?.hasAttribute('transform')).toBe(false);
});

test('raised secondary actions keep a transparent face at each compact size', async () => {
  const view = render(Button, { label: 'Cancel', raised: true });
  const button = screen.getByRole('button');
  button.parentElement?.classList.add('ascii-theme');
  for (const [size, height] of [['s', 26], ['m', 32], ['l', 39]] as const) {
    await view.rerender({ size });
    expect(getComputedStyle(button).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(button.offsetHeight).toBe(matchMedia('(pointer: coarse)').matches ? 44 : height);
  }
});

test('large avatar has a second step and supports custom initials', async () => {
  render(Avatar, { size: 'l', name: 'Kim Lee', fallback: { initials: 'KL', background: '#ffaf7c', color: '#171313' } });
  const avatar = screen.getByRole('img', { name: 'Kim Lee' });
  expect(avatar.textContent?.trim()).toBe('KL');
  expect(getComputedStyle(avatar).clipPath.split(',')).toHaveLength(20);
});

test('raised danger uses a distinct solid red with white text, preserving inline danger', async () => {
  const view = render(Button, { variant: 'danger', label: 'Delete', raised: true });
  const button = screen.getByRole('button');
  button.parentElement?.classList.add('ascii-theme');
  expect(getComputedStyle(button, '::before').backgroundColor).toBe('rgb(193, 78, 69)');
  expect(getComputedStyle(button).color).toBe('rgb(255, 255, 255)');
  await view.rerender({ raised: false });
  expect(getComputedStyle(button).color).toBe('rgb(255, 182, 168)');
});

test('a pixel message bubble is decorative next to the button label', () => {
  render(Button, { label: 'Write a comment', icon: 'message', variant: 'primary', raised: true });
  const bubble = screen.getByRole('button', { name: 'Write a comment' }).querySelector('svg');
  expect(bubble?.getAttribute('viewBox')).toBe('0 0 16 16');
  expect(bubble?.getAttribute('aria-hidden')).toBe('true');
});
