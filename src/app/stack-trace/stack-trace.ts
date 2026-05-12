import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StackTraceParser, Node } from '../parser';

@Component({
  selector: 'app-stack-trace',
  imports: [CommonModule, FormsModule],
  templateUrl: './stack-trace.html',
  styleUrl: './stack-trace.css',
})
export class StackTrace {
  input: string = '';
  root: Node | null = null;

  parse() {
    this.root = StackTraceParser.parse(this.input);
  }

  print(node: Node, prefix: string = '', isLast: boolean = true): string[] {
    let lines: string[] = [];

    let line = prefix;

    if (prefix !== '') {
      line += isLast ? '└── ' : '├── ';
    }

    line += `${node.text} (${node.type})`;
    lines.push(line);

    node.children.forEach((child, i) => {
      const last = i === node.children.length - 1;

      const childLines = this.print(
        child,
        prefix + (isLast ? '    ' : '│   '),
        last
      );

      lines.push(...childLines);
    });

    return lines;
  }
}
