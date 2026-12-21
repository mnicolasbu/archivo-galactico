import { ResultPipe } from './result.pipe';

describe('ResultPipe', () => {
  const pipe = new ResultPipe();

  it('devuelve "Suspenso" con 4,99', () => {
    expect(pipe.transform(4.99)).toBe('Suspenso');
  });

  it('devuelve "Aprobado" con 5,00 (límite incluido)', () => {
    expect(pipe.transform(5.0)).toBe('Aprobado');
  });
});