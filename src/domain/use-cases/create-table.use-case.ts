export interface CreateTableUseCase {
  execute: (options: CreateTableOptions) => string;
}

export interface CreateTableOptions {
  b: number;
  l?: number;
}

export class CreateTable implements CreateTableUseCase {
  constructor() /**  DI - Dependency Injection */
  {}

  execute({ b, l = 10 }: CreateTableOptions): string {
    let outputMessage = "";
    for (let i = 1; i <= l; i++) {
      outputMessage += `${b} x ${i} = ${b * i}\n`;
    }

    return outputMessage;
  }
}
