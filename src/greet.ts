export interface GreetOptions {
  name?: string;
  shout?: boolean;
}

export function greet({ name = "world", shout = false }: GreetOptions = {}): string {
  const message = `Hello, ${name}!`;
  return shout ? message.toUpperCase() : message;
}
