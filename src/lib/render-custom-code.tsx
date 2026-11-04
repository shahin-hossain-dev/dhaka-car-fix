import parse, { Element, Text, type HTMLReactParserOptions } from "html-react-parser";
import Script from "next/script";

/**
 * Renders an admin-supplied HTML snippet (from Settings → custom code) as
 * React nodes. `<script>` tags are swapped for `next/script` so external
 * sources are fetched correctly and inline code still executes, instead of
 * being dropped as inert text by the default DOM->React conversion.
 */
export function renderCustomCode(html: string | null | undefined, keyPrefix: string) {
  if (!html) return null;

  let scriptIndex = 0;
  const options: HTMLReactParserOptions = {
    replace: (domNode) => {
      // <head> cannot contain bare text nodes (stray whitespace/text not
      // wrapped in a tag) — React throws a hydration error if it does.
      // Nested text (e.g. inside <title>) is untouched since its parent is set.
      // Must return a valid element (not null/undefined) — html-react-parser
      // only honors `replace`'s result when `isValidElement` is true, and
      // otherwise silently falls through to its default text rendering.
      if (keyPrefix === "head" && domNode instanceof Text && !domNode.parent) {
        return <></>;
      }

      if (!(domNode instanceof Element) || domNode.name !== "script") return undefined;

      scriptIndex += 1;
      const { src, ...rest } = domNode.attribs;
      const id = domNode.attribs.id || `${keyPrefix}-script-${scriptIndex}`;
      const inline = domNode.children
        .filter((child): child is Text => child instanceof Text)
        .map((child) => child.data)
        .join("");

      return (
        <Script
          key={id}
          id={id}
          src={src || undefined}
          strategy="afterInteractive"
          {...rest}
          {...(inline ? { dangerouslySetInnerHTML: { __html: inline } } : {})}
        />
      );
    },
  };

  return parse(html, options);
}
