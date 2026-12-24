/**
 * Runs in <head> before first paint, so the page is laid out correctly from the start.
 * Only cheap checks belong here. Whether WebGL really works is checked later, in stage-mode.ts.
 */
export const stageModeScript = `(function(){var d=document.documentElement,n=navigator;d.dataset.stage=(matchMedia("(prefers-reduced-motion: reduce)").matches||!window.WebGL2RenderingContext||(n.connection&&n.connection.saveData)||(n.deviceMemory&&n.deviceMemory<=2))?"still":"live"})()`;
