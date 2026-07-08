import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ExerciciosService {
  // 1. Validação de Senha
  senhaValida(senha: string): boolean {
    if (!senha || senha.length < 8) return false;

    // Usando Regex para verificar letras e números
    const temLetra = /[a-zA-Z]/.test(senha);
    const temNumero = /\d/.test(senha);

    return temLetra && temNumero;
  }

  // 2. Classificação de Idade
  classificar(idade: number): string {
    if (idade < 0) {
      throw new BadRequestException('Idade não pode ser negativa');
    }
    if (idade <= 12) return 'CRIANCA';
    if (idade <= 17) return 'ADOLESCENTE';
    if (idade <= 59) return 'ADULTO';
    return 'IDOSO';
  }

  // 3. Verificação de Estoque
  temEstoque(quantidade: number): boolean {
    if (quantidade < 0) {
      throw new BadRequestException('Quantidade não pode ser negativa');
    }
    return quantidade > 0;
  }

  // 4. Formatação de Nome
  formatar(nome: string): string | null {
    if (!nome) return null;
    return nome.trim().toUpperCase();
  }

  // 5. Verificação de Email
  emailValido(email: string): boolean {
    if (!email) return false;

    const posicaoArroba = email.indexOf('@');
    if (posicaoArroba === -1) return false;

    const posicaoPonto = email.indexOf('.', posicaoArroba);
    return posicaoPonto > posicaoArroba;
  }

  // 6. Busca em Lista de Produtos
  produtoExiste(produtos: string[], nome: string): boolean {
    if (!produtos || produtos.length === 0) return false;
    return produtos.includes(nome);
  }

  // 7. Cálculo de Frete
  calcularFrete(peso: number): number {
    if (peso <= 0) {
      throw new BadRequestException('Peso inválido');
    }
    if (peso <= 1) return 10.0;
    if (peso <= 5) return 20.0;
    return 30.0;
  }

  // 8. Conversão de Status
  traduzirStatus(status: number): string {
    switch (status) {
      case 1:
        return 'NOVO';
      case 2:
        return 'PAGO';
      case 3:
        return 'ENVIADO';
      case 4:
        return 'CANCELADO';
      default:
        return 'STATUS INEXISTENTE';
    }
  }

  // 9. Verificação de Maioridade
  ehMaiorDeIdade(idade: number): boolean {
    if (idade < 0) {
      throw new BadRequestException('Idade não pode ser negativa');
    }
    return idade >= 18;
  }

  // 10. Filtro de Palavras
  contemPalavra(texto: string, palavra: string): boolean {
    if (!texto || !palavra) return false;
    return texto.includes(palavra);
  }
}
