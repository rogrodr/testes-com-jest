import { Test, TestingModule } from '@nestjs/testing';
import { Exercicios2Service } from './exercicios2.service';
import { BadRequestException } from '@nestjs/common';

describe('Exercicios2Service', () => {
  let service: Exercicios2Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Exercicios2Service],
    }).compile();

    service = module.get<Exercicios2Service>(Exercicios2Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('1. Validação de Senha', () => {
    it('Senha válida', () => expect(service.senhaValida('Senha123')).toBe(true));
    it('Senha com menos de 8 caracteres', () => expect(service.senhaValida('Sen12')).toBe(false));
    it('Senha sem números', () => expect(service.senhaValida('SenhaForte')).toBe(false));
    it('Senha sem letras', () => expect(service.senhaValida('12345678')).toBe(false));
    it('Senha nula', () => expect(service.senhaValida(null)).toBe(false));
  });

  describe('2. Classificação de Idade', () => {
    it('Idade criança', () => expect(service.classificar(10)).toBe('CRIANCA'));
    it('Idade adolescente', () => expect(service.classificar(15)).toBe('ADOLESCENTE'));
    it('Idade adulto', () => expect(service.classificar(30)).toBe('ADULTO'));
    it('Idade idoso', () => expect(service.classificar(65)).toBe('IDOSO'));
    it('Idade negativa (exceção)', () => {
      expect(() => service.classificar(-5)).toThrow(BadRequestException);
    });
  });

  describe('3. Verificação de Estoque', () => {
    it('Produto com estoque', () => expect(service.temEstoque(10)).toBe(true));
    it('Produto sem estoque', () => expect(service.temEstoque(0)).toBe(false));
    it('Quantidade negativa (exceção)', () => {
      expect(() => service.temEstoque(-2)).toThrow(BadRequestException);
    });
  });

  describe('4. Formatação de Nome', () => {
    it('Nome com espaços', () => expect(service.formatar('  Joao ')).toBe('JOAO'));
    it('Nome já formatado', () => expect(service.formatar('MARIA')).toBe('MARIA'));
    it('Nome com letras minúsculas', () => expect(service.formatar('pedro')).toBe('PEDRO'));
    it('Nome nulo', () => expect(service.formatar(null)).toBeNull());
  });

  describe('5. Verificação de Email', () => {
    it('Email válido', () => expect(service.emailValido('teste@dominio.com')).toBe(true));
    it('Email sem @', () => expect(service.emailValido('testedominio.com')).toBe(false));
    it('Email sem domínio (sem ponto pós @)', () => expect(service.emailValido('teste@dominio')).toBe(false));
    it('Email vazio', () => expect(service.emailValido('')).toBe(false));
    it('Email nulo', () => expect(service.emailValido(null)).toBe(false));
  });

  describe('6. Busca em Lista de Produtos', () => {
    const lista = ['Mesa', 'Cadeira', 'Sofá'];
    it('Produto existente', () => expect(service.produtoExiste(lista, 'Cadeira')).toBe(true));
    it('Produto inexistente', () => expect(service.produtoExiste(lista, 'Cama')).toBe(false));
    it('Lista vazia', () => expect(service.produtoExiste([], 'Cadeira')).toBe(false));
    it('Lista nula', () => expect(service.produtoExiste(null, 'Cadeira')).toBe(false));
  });

  describe('7. Cálculo de Frete', () => {
    it('Peso até 1kg', () => expect(service.calcularFrete(0.5)).toBe(10));
    it('Peso até 5kg', () => expect(service.calcularFrete(3)).toBe(20));
    it('Peso acima de 5kg', () => expect(service.calcularFrete(6)).toBe(30));
    it('Peso zero', () => expect(service.calcularFrete(0)).toBe(0));
    it('Peso negativo', () => {
      expect(() => service.calcularFrete(-1)).toThrow(BadRequestException);
    });
  });

  describe('8. Conversão de Status', () => {
    it('Cada status válido', () => {
      expect(service.traduzirStatus(1)).toBe('NOVO');
      expect(service.traduzirStatus(2)).toBe('PAGO');
      expect(service.traduzirStatus(3)).toBe('ENVIADO');
      expect(service.traduzirStatus(4)).toBe('CANCELADO');
    });
    it('Status inexistente', () => {
      expect(() => service.traduzirStatus(99)).toThrow(BadRequestException);
    });
  });

  describe('9. Verificação de Maioridade', () => {
    it('Idade 18', () => expect(service.ehMaiorDeIdade(18)).toBe(true));
    it('Idade maior que 18', () => expect(service.ehMaiorDeIdade(25)).toBe(true));
    it('Idade menor que 18', () => expect(service.ehMaiorDeIdade(17)).toBe(false));
    it('Idade negativa', () => {
      expect(() => service.ehMaiorDeIdade(-5)).toThrow(BadRequestException);
    });
  });

  describe('10. Filtro de Palavras', () => {
    it('Texto contém palavra', () => expect(service.contemPalavra('Olá mundo', 'mundo')).toBe(true));
    it('Texto não contém palavra', () => expect(service.contemPalavra('Olá mundo', 'terra')).toBe(false));
    it('Texto vazio', () => expect(service.contemPalavra('', 'mundo')).toBe(false));
    it('Texto nulo', () => expect(service.contemPalavra(null, 'mundo')).toBe(false));
  });
});