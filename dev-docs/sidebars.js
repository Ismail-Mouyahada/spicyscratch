/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    {
      type: "category",
      label: "Introduction",
      link: {
        type: "doc",
        id: "introduction/get-started",
      },
      items: ["introduction/development", "introduction/contributing"],
    },
    {
      type: "category",
      label: "Codebase",
      items: ["codebase/json-schema", "codebase/frames"],
    },
    {
      type: "category",
      label: "@spicyscratch/spicyscratch",
      collapsed: false,
      items: [
        "@spicyscratch/spicyscratch/installation",
        "@spicyscratch/spicyscratch/integration",
        "@spicyscratch/spicyscratch/customizing-styles",
        {
          type: "category",
          label: "API",
          link: {
            type: "doc",
            id: "@spicyscratch/spicyscratch/api/api-intro",
          },
          items: [
            {
              type: "category",
              label: "Props",
              link: {
                type: "doc",
                id: "@spicyscratch/spicyscratch/api/props/props",
              },
              items: [
                "@spicyscratch/spicyscratch/api/props/initialdata",
                "@spicyscratch/spicyscratch/api/props/spicyscratch-api",
                "@spicyscratch/spicyscratch/api/props/render-props",
                "@spicyscratch/spicyscratch/api/props/ui-options",
              ],
            },
            {
              type: "category",
              label: "Children Components",
              link: {
                type: "doc",
                id: "@spicyscratch/spicyscratch/api/children-components/children-components-intro",
              },
              items: [
                "@spicyscratch/spicyscratch/api/children-components/main-menu",
                "@spicyscratch/spicyscratch/api/children-components/welcome-screen",
                "@spicyscratch/spicyscratch/api/children-components/sidebar",
                "@spicyscratch/spicyscratch/api/children-components/footer",
                "@spicyscratch/spicyscratch/api/children-components/live-collaboration-trigger",
              ],
            },
            {
              type: "category",
              label: "Utils",
              link: {
                type: "doc",
                id: "@spicyscratch/spicyscratch/api/utils/utils-intro",
              },
              items: [
                "@spicyscratch/spicyscratch/api/utils/export",
                "@spicyscratch/spicyscratch/api/utils/restore",
              ],
            },
            "@spicyscratch/spicyscratch/api/constants",
            "@spicyscratch/spicyscratch/api/spicyscratch-element-skeleton",
          ],
        },
        "@spicyscratch/spicyscratch/faq",
        "@spicyscratch/spicyscratch/development",
      ],
    },
    {
      type: "category",
      label: "@spicyscratch/mermaid-to-spicyscratch",
      link: {
        type: "doc",
        id: "@spicyscratch/mermaid-to-spicyscratch/installation",
      },
      items: [
        "@spicyscratch/mermaid-to-spicyscratch/api",
        "@spicyscratch/mermaid-to-spicyscratch/development",
        {
          type: "category",
          label: "Codebase",
          link: {
            type: "doc",
            id: "@spicyscratch/mermaid-to-spicyscratch/codebase/codebase",
          },
          items: [
            {
              type: "category",
              label: "How Parser works under the hood?",
              link: {
                type: "doc",
                id: "@spicyscratch/mermaid-to-spicyscratch/codebase/parser/parser",
              },
              items: [
                "@spicyscratch/mermaid-to-spicyscratch/codebase/parser/flowchart",
              ],
            },
            "@spicyscratch/mermaid-to-spicyscratch/codebase/new-diagram-type",
          ],
        },
      ],
    },
  ],
};

module.exports = sidebars;
