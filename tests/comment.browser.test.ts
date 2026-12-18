import { afterEach, expect, test } from 'vitest';
import { cleanup, render, screen } from '@testing-library/svelte';
import { userEvent } from 'vitest/browser';
import { createRawSnippet } from 'svelte';
import { Comment } from '../src/lib';

afterEach(cleanup);

const base = {
  author: 'Lee',
  time: '10:15',
  datetime: '2026-01-03T10:15:00Z',
  children: createRawSnippet(() => ({ render: () => '<span>Good find!</span>' }))
};

test('a reader can focus the quoted source before reaching the reply action', async () => {
  render(Comment, {
    ...base,
    quote: { author: 'Kim', text: 'Tracks in snow', href: '#first' },
    actions: createRawSnippet(() => ({ render: () => '<button>Reply</button>' }))
  });
  const reply = screen.getByRole('article', { name: 'Lee' });
  expect(reply.textContent).toContain('Good find!');
  expect(screen.getByText('10:15').getAttribute('datetime')).toBe(base.datetime);
  const source = screen.getByRole('link', { name: 'Kim Tracks in snow' });
  expect(source.getAttribute('href')).toBe('#first');
  await userEvent.tab();
  expect(document.activeElement).toBe(source);
  await userEvent.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Reply' }));
});

test('a missing source keeps its label inside a non-interactive quotation', () => {
  render(Comment, { ...base, quote: { text: 'Comment removed' } });
  expect(screen.getByRole('blockquote').textContent).toContain('Comment removed');
  expect(screen.queryByRole('link')).toBeNull();
  expect(screen.queryByRole('button')).toBeNull();
});

test('compact reply is accessible before the quote and responds to keyboard activation', async () => {
  let opened = false;
  render(Comment, {
    ...base,
    quote: { author: 'Kim', text: 'Tracks', href: '#first' },
    reply: { label: 'Reply', expanded: false, onclick: () => { opened = true; } }
  });
  const button = screen.getByRole('button', { name: 'Reply' });
  expect(button.getAttribute('aria-expanded')).toBe('false');
  await userEvent.tab();
  expect(document.activeElement).toBe(button);
  await userEvent.keyboard('{Enter}');
  expect(opened).toBe(true);
});
