import { h, type FunctionalComponent } from "vue";

// Plain text with [label](https://…) links.
const RichText: FunctionalComponent<{ text: string }> = ({ text }) =>
  text.split(/(\[[^\]]+\]\(https:\/\/[^)]+\))/).map((part) => {
    const link = part.match(/^\[([^\]]+)\]\((.+)\)$/);
    return link
      ? h("a", { href: link[2], target: "_blank", rel: "noopener noreferrer", class: "link" }, link[1])
      : part;
  });
RichText.props = ["text"];

export default RichText;
