export class Node {
  id: number;
  text: string;
  type: string;
  indent: number;
  children: Node[] = [];

  constructor(id: number, text: string, type: string, indent: number) {
    this.id = id;
    this.text = text;
    this.type = type;
    this.indent = indent;
  }
}

export class StackTraceParser {
  private static ID = 0;

  private static createNode(text: string, type: string, indent: number): Node {
    return new Node(++this.ID, text, type, indent);
  }

  static parse(input: string): Node {
    const lines = input.split("\n");

    const root = this.createNode("ROOT", "root", -1);
    const stack: Node[] = [root];

    for (const raw of lines) {
      if (raw.trim().length === 0) continue;
      this.handleLine(raw, stack);
    }

    return root;
  }

  private static handleLine(line: string, stack: Node[]) {
    const indent = this.getIndentLevel(line);
    const node = this.classify(line.trim(), indent);

    this.adjustStack(stack, indent);

    stack[stack.length - 1].children.push(node);
    stack.push(node);
  }

  private static adjustStack(stack: Node[], indent: number) {
    while (stack.length > 1 && stack[stack.length - 1].indent >= indent) {
      stack.pop();
    }
  }

  private static classify(line: string, indent: number): Node {
    if (this.isFrame(line)) return this.createNode(line, "frame", indent);
    if (this.isCause(line)) return this.createNode(line, "cause", indent);
    if (this.isException(line)) return this.createNode(line, "exception", indent);
    if (this.isContinuation(line)) return this.createNode(line, "info", indent);

    return this.createNode(line, "unknown", indent);
  }

  private static isFrame(l: string): boolean {
    return l.startsWith("at ")
      || l.startsWith("#")
      || l.includes(".java:")
      || l.includes(".py")
      || l.includes(".go:")
      || l.includes(".cs:")
      || l.includes(".php");
  }

  private static isCause(l: string): boolean {
    return l.startsWith("Caused by")
      || l.startsWith("Inner Exception")
      || l.includes("direct cause");
  }

  private static isContinuation(l: string): boolean {
    return l.startsWith("...") || l.includes("more");
  }

  private static isException(l: string): boolean {
    return l.includes("Exception")
      || l.includes("Error")
      || l.includes("panic")
      || l.includes("Fatal")
      || l.includes("Traceback");
  }

  private static getIndentLevel(line: string): number {
    let count = 0;

    for (let i = 0; i < line.length; i++) {
      if (line.charAt(i) === " ") count++;
      else break;
    }

    return count;
  }
}
