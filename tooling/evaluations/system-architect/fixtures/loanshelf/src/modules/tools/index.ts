// Tools module. Owns: tools. Emits: nothing.
export interface Tool {
  id: string;
  label: string;
  category: string;
  retiredOn: string | null;
}

export function isLendable(tool: Tool): boolean {
  return tool.retiredOn === null;
}
