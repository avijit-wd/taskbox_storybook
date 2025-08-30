import type { Preview } from "@storybook/react";
import "../src/index.css";
import { initialize, mswDecorator } from "msw-storybook-addon";

initialize();

const preview: Preview = {
  decorators: [mswDecorator],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
