import { definePreview } from '@storybook/nextjs-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { onest, unbounded } from '../src/app/fonts';
import '../src/app/globals.css';

// Storybook does not see the site layout, so apply the font classes here
// (same as layout.tsx does on <html> and <body>), also for Docs pages.
if (typeof document !== 'undefined') {
  document.documentElement.classList.add(onest.variable, unbounded.variable);
  document.body.classList.add('font-sans');
}

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <div className={`${onest.variable} ${unbounded.variable} font-sans`}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
