export const layoutSchemaDescription = {
  type: "LayoutDocument",
  description:
    "A tree of UI nodes with layout and styling metadata. The root is a container representing the full screen.",
  nodeTypes: ["container", "text", "image", "button", "input"],
  node: {
    id: "string",
    type: "string",
    name: "string",
    text: "string (for text/button)",
    alt: "string (for image)",
    src: "string (optional image data url)",
    classes: "string (tailwind utility classes)",
    styles: "object (optional inline styles key/value)",
    children: "array of nodes"
  }
};

export function validateLayoutDocument(doc) {
  if (!doc || typeof doc !== "object") {
    return { ok: false, error: "Layout document must be an object." };
  }

  if (!doc.root || typeof doc.root !== "object") {
    return { ok: false, error: "Layout document must include a root node." };
  }

  const errors = [];
  const visit = (node) => {
    if (!node || typeof node !== "object") {
      errors.push("Node is not an object.");
      return;
    }
    if (!node.type) {
      errors.push("Node is missing type.");
    }
    if (node.children && !Array.isArray(node.children)) {
      errors.push("Node children must be an array.");
    }
    if (Array.isArray(node.children)) {
      node.children.forEach(visit);
    }
  };

  visit(doc.root);

  if (errors.length > 0) {
    return { ok: false, error: errors.join(" ") };
  }

  return { ok: true };
}
