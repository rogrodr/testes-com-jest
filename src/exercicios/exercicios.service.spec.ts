import { Test, TestingModule } from '@nestjs/testing';
import { ExerciciosService } from './exercicios.service';
import { BadRequestException } from '@nestjs/common';

describe('ExerciciosService', () => {
  let service: ExerciciosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExerciciosService],
    }).compile();

    service = module.get<ExerciciosService>(ExerciciosService);
  });

  // ================= 1. Validação de Senha =================
  describe('senhaValida', () => {
    it('deve retornar true para senha válida', () =>
      expect(service.senhaValida('senha123')).toBe(true));
    it('deve retornar false para senha com menos de 8 caracteres', () =>
      expect(service.senhaValida('sen12')).toBe(false));
    it('deve retornar false para senha sem números', () =>
      expect(service.senhaValida('senhamaisoito')).toBe(false));
    it('deve retornar false para senha sem letras', () =>
      expect(service.senhaValida('123456789')).toBe(false));
    it('deve retornar false para senha nula/vazia', () =>
      expect(service.senhaValida('')).toBe(false));
  });

  // ================= 2. Classificação de Idade =================
  describe('classificar', () => {
    it('deve retornar CRIANCA', () =>
      expect(service.classificar(10)).toBe('CRIANCA'));
    it('deve retornar ADOLESCENTE', () =>
      expect(service.classificar(15)).toBe('ADOLESCENTE'));
    it('deve retornar ADULTO', () =>
      expect(service.classificar(30)).toBe('ADULTO'));
    it('deve retornar IDOSO', () =>
      expect(service.classificar(65)).toBe('IDOSO'));
    it('deve lançar exceção para idade negativa', () => {
      expect(() => service.classificar(-5)).toThrow(BadRequestException);
    });
  });

  // ================= 3. Verificação de Estoque =================
  describe('temEstoque', () => {
    it('deve retornar true para produto com estoque', () =>
      expect(service.temEstoque(10)).toBe(true));
    it('deve retornar false para produto sem estoque', () =>
      expect(service.temEstoque(0)).toBe(false));
    it('deve lançar exceção para quantidade negativa', () => {
      expect(() => service.temEstoque(-2)).toThrow(BadRequestException);
    });
  });

  // ================= 4. Formatação de Nome =================
  describe('formatar', () => {
    it('deve formatar nome com espaços', () =>
      expect(service.formatar('   Maria  ')).toBe('MARIA'));
    it('deve manter nome já formatado', () =>
      expect(service.formatar('JOAO')).toBe('JOAO'));
    it('deve formatar nome com letras minúsculas', () =>
      expect(service.formatar('pedro')).toBe('PEDRO'));
    it('deve retornar nulo se nome for vazio/nulo', () =>
      expect(service.formatar('')).toBeNull());
  });

  // ================= 5. Verificação de Email =================
  describe('emailValido', () => {
    it('deve retornar true para email válido', () =>
      expect(service.emailValido('teste@gmail.com')).toBe(true));
    it('deve retornar false para email sem @', () =>
      expect(service.emailValido('testegmail.com')).toBe(false));
    it('deve retornar false para email sem domínio', () =>
      expect(service.emailValido('teste@gmail')).toBe(false));
    it('deve retornar false para email vazio', () =>
      expect(service.emailValido('')).toBe(false));
    it('deve retornar false para email nulo/indefinido', () =>
      expect(service.emailValido(null as any)).toBe(false));
  });

  // ================= 6. Busca em Lista de Produtos =================
  describe('produtoExiste', () => {
    const lista = ['Arroz', 'Feijao', 'Macarrao'];
    it('deve retornar true para produto existente', () =>
      expect(service.produtoExiste(lista, 'Feijao')).toBe(true));
    it('deve retornar false para produto inexistente', () =>
      expect(service.produtoExiste(lista, 'Carne')).toBe(false));
    it('deve retornar false para lista vazia', () =>
      expect(service.produtoExiste([], 'Arroz')).toBe(false));
    it('deve retornar false para lista nula/indefinida', () =>
      expect(service.produtoExiste(null as any, 'Arroz')).toBe(false));
  });

  // ================= 7. Cálculo de Frete =================
  describe('calcularFrete', () => {
    it('deve calcular frete até 1kg', () =>
      expect(service.calcularFrete(0.5)).toBe(10.0));
    it('deve calcular frete até 5kg', () =>
      expect(service.calcularFrete(3.0)).toBe(20.0));
    it('deve calcular frete acima de 5kg', () =>
      expect(service.calcularFrete(10.0)).toBe(30.0));
    it('deve lançar exceção para peso zero', () =>
      expect(() => service.calcularFrete(0)).toThrow(BadRequestException));
    it('deve lançar exceção para peso negativo', () =>
      expect(() => service.calcularFrete(-1)).toThrow(BadRequestException));
  });

  // ================= 8. Conversão de Status =================
  describe('traduzirStatus', () => {
    it('deve traduzir cada status válido', () => {
      expect(service.traduzirStatus(1)).toBe('NOVO');
      expect(service.traduzirStatus(2)).toBe('PAGO');
      expect(service.traduzirStatus(3)).toBe('ENVIADO');
      expect(service.traduzirStatus(4)).toBe('CANCELADO');
    });
    it('deve retornar STATUS INEXISTENTE para código inválido', () =>
      expect(service.traduzirStatus(99)).toBe('STATUS INEXISTENTE'));
  });

  // ================= 9. Verificação de Maioridade =================
  describe('ehMaiorDeIdade', () => {
    it('deve retornar true para idade 18', () =>
      expect(service.ehMaiorDeIdade(18)).toBe(true));
    it('deve retornar true para idade maior que 18', () =>
      expect(service.ehMaiorDeIdade(25)).toBe(true));
    it('deve retornar false para idade menor que 18', () =>
      expect(service.ehMaiorDeIdade(16)).toBe(false));
    it('deve lançar exceção para idade negativa', () =>
      expect(() => service.ehMaiorDeIdade(-5)).toThrow(BadRequestException));
  });

  // ================= 10. Filtro de Palavras =================
  describe('contemPalavra', () => {
    it('deve retornar true se texto contém palavra', () =>
      expect(service.contemPalavra('O rato roeu a roupa', 'rato')).toBe(true));
    it('deve retornar false se texto não contém palavra', () =>
      expect(service.contemPalavra('O rato roeu a roupa', 'gato')).toBe(false));
    it('deve retornar false se texto for vazio', () =>
      expect(service.contemPalavra('', 'rato')).toBe(false));
    it('deve retornar false se texto for nulo', () =>
      expect(service.contemPalavra(null as any, 'rato')).toBe(false));
  });
});
