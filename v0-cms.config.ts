import { defaultSchema, defineCollection, defineConfig } from "v0-cms/config"

export default defineConfig({
  collections: {
    resources: defineCollection({
      label: "Resources",
      schema: defaultSchema,
    }),
  },
})
