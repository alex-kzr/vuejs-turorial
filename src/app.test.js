import { afterEach, expect, it, vi } from 'vitest';
import { createApp, nextTick } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import App from './App.vue';
import routes from './routes';

let app;
afterEach(() => { app?.unmount(); document.body.innerHTML = ''; vi.unstubAllGlobals(); });

it('loads, filters, navigates and submits blog posts', async () => {
  const fetchMock = vi.fn((url, options) => Promise.resolve({
    ok: true,
    json: () => Promise.resolve(options ? { name: 'new' } : {
      one: { title: 'First post', content: 'Content', author: 'Author', categories: [] },
    }),
  }));
  vi.stubGlobal('fetch', fetchMock);
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push('/');
  await router.isReady();
  const element = document.createElement('div');
  document.body.appendChild(element);
  app = createApp(App).use(router);
  app.mount(element);
  await vi.waitFor(() => expect(element.textContent).toContain('FIRST POST'));
  const search = element.querySelector('#search');
  search.value = 'missing';
  search.dispatchEvent(new Event('input', { bubbles: true }));
  await nextTick();
  expect(element.textContent).not.toContain('FIRST POST');
  await router.push('/add');
  await nextTick();
  element.querySelector('#add-blog button').click();
  await vi.waitFor(() => expect(element.textContent).toContain('Thanks for adding your post'));
  expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('/posts.json'), expect.objectContaining({ method: 'POST' }));
});
