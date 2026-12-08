export interface AiProvider {
  chat(message: string): AsyncGenerator<string>;
}
