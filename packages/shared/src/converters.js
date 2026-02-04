const SELF_CLOSING_TYPES = new Set(["image", "input"]);

function classes(node) {
  return node.classes ? ` class=\"${node.classes}\"` : "";
}

function styles(node) {
  if (!node.styles || typeof node.styles !== "object") {
    return "";
  }
  const entries = Object.entries(node.styles)
    .map(([key, value]) => `${key}:${value}`)
    .join(";");
  return entries ? ` style=\"${entries}\"` : "";
}

function renderNodeHtml(node) {
  const children = Array.isArray(node.children) ? node.children : [];
  const attrs = `${classes(node)}${styles(node)}`;

  switch (node.type) {
    case "text":
      return `<p${attrs}>${node.text || ""}</p>`;
    case "button":
      return `<button${attrs}>${node.text || "Button"}</button>`;
    case "input":
      return `<input${attrs} placeholder=\"${node.text || ""}\" />`;
    case "image":
      return `<img${attrs} alt=\"${node.alt || ""}\" src=\"${node.src || ""}\" />`;
    case "container":
    default: {
      const inner = children.map(renderNodeHtml).join("");
      return `<div${attrs}>${inner}</div>`;
    }
  }
}

function renderNodeVue(node, indent = 2) {
  const padding = " ".repeat(indent);
  const children = Array.isArray(node.children) ? node.children : [];
  const attrs = `${classes(node)}${styles(node)}`;

  let tag = "div";
  let content = "";

  switch (node.type) {
    case "text":
      tag = "p";
      content = node.text || "";
      break;
    case "button":
      tag = "button";
      content = node.text || "Button";
      break;
    case "input":
      tag = "input";
      content = null;
      break;
    case "image":
      tag = "img";
      content = null;
      break;
    default:
      tag = "div";
  }

  if (SELF_CLOSING_TYPES.has(node.type)) {
    const extra = node.type === "input" ? ` placeholder=\"${node.text || ""}\"` : "";
    const imgAttrs = node.type === "image" ? ` alt=\"${node.alt || ""}\" src=\"${node.src || ""}\"` : "";
    return `${padding}<${tag}${attrs}${extra}${imgAttrs} />`;
  }

  if (children.length === 0) {
    return `${padding}<${tag}${attrs}>${content}</${tag}>`;
  }

  const inner = children.map((child) => renderNodeVue(child, indent + 2)).join("\n");
  return `${padding}<${tag}${attrs}>\n${inner}\n${padding}</${tag}>`;
}

export function layoutToHtml(layout) {
  return renderNodeHtml(layout.root);
}

export function layoutToVueSfc(layout) {
  const template = renderNodeVue(layout.root, 2);
  return `<template>\n${template}\n</template>\n`;
}
