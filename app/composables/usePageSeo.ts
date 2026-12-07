/**
 * Sets a page's title and description, and repeats them in the Open Graph tags
 * that link previews (WhatsApp, LinkedIn, X) read.
 */
export function usePageSeo({ title, description }: { title: string, description: string }) {
  useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
}
