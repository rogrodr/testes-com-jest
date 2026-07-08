import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class Exercicios2Service {
  // 1. Validação de Senha
  senhaValida(senha: string | null): boolean {
    if (!senha) return false;
    if (senha.length < 8) return false;
    const temLetra = /[a-zA-Z]/.test(senha);
    const temNumero = /[0-9]/.test(senha);
    return temLetra && temNumero;
  }

  // 2. Classificação de Idade
  classificar(idade: number): string {
    if (idade < 0) throw new BadRequestException('Idade não pode ser negativa');
    if (idade <= 12) return 'CRIANCA';
    if (idade <= 17) return 'ADOLESCENTE';
    if (idade <= 59) return 'ADULTO';
    return 'IDOSO';
  }

  // 3. Verificação de Estoque
  temEstoque(quantidade: number): boolean {
    if (quantidade < 0) throw new BadRequestException('Quantidade negativa');
    return quantidade > 0;
  }

  // 4. Formatação de Nome
  formatar(nome: string | null): string | null {
    if (!nome) return null;
    return nome.trim().toUpperCase();
  }

  // 5. Verificação de Email
  emailValido(email: string | null): boolean {
    if (!email || email.trim() === '') return false;
    const arrobaIndex = email.indexOf('@');
    if (arrobaIndex === -1) return false;
    
    const pontoAposArroba = email.indexOf('.', arrobaIndex);
    return pontoAposArroba !== -1;
  }

  // 6. Busca em Lista de Produtos
  produtoExiste(produtos: string[] | null, nome: string): boolean {
    if (!produtos || produtos.length === 0) return false;
    return produtos.includes(nome);
  }

  // 7. Cálculo de Frete
  calcularFrete(peso: number): number {
    if (peso < 0) throw new BadRequestException('Peso negativo');
    if (peso === 0) return 0;
    if (peso <= 1) return 10;
    if (peso <= 5) return 20;
    return 30;
  }

  // 8. Conversão de Status
  traduzirStatus(status: number): string {
    switch (status) {
      case 1: return 'NOVO';
      case 2: return 'PAGO';
      case 3: return 'ENVIADO';
      case 4: return 'CANCELADO';
      default: throw new BadRequestException('Status inexistente');
    }
  }

  // 9. Verificação de Maioridade
  ehMaiorDeIdade(idade: number): boolean {
    if (idade < 0) throw new BadRequestException('Idade negativa');
    return idade >= 18;
  }

  // 10. Filtro de Palavras
  contemPalavra(texto: string | null, palavra: string): boolean {
    if (!texto) return false;
    return texto.includes(palavra);
  }
}