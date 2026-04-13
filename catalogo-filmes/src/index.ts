import { Filme } from "./models/filme";
import { CatalogoFilmes } from "./services/CatalogoFilmes";
import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const catalogo = new CatalogoFilmes();

function menu(): void {
  console.log(`
----Catálogo de Filmes----
1. Adicionar filme
2. Buscar Filme por título
3. Buscar Filme por gênero
4. Excluir Filme
5. Listar todos os Filmes
6. Sair
`);

  rl.question("Escolha uma opção: ", (opcao) => {
    switch (opcao) {
      case "1":
        adicionarFilme();
        break;

      case "2":
        rl.question("Digite o título: ", (titulo) => {
        const resultados = catalogo.buscarTitulo(titulo);

        if (resultados.length === 0) {
            console.log("Nenhum filme encontrado.");
        } else {
            resultados.forEach((f, index) => {
            console.log(`${index + 1}. ${f.titulo} (${f.ano_lancamento})
        Gênero: ${f.genero}
        Duração: ${f.duracao_min} min
        Avaliação: ${f.avaliacao ?? "Não avaliado"}`);
            });
        }

        menu();
        });

      case "3":
        rl.question("Digite o gênero: ", (genero) => {
        const resultados = catalogo.buscarGenero(genero);

        if (resultados.length === 0) {
            console.log("Nenhum filme encontrado.");
        } else {
            resultados.forEach((f, index) => {
            console.log(`${index + 1}. ${f.titulo} (${f.ano_lancamento})
        Gênero: ${f.genero}
        Duração: ${f.duracao_min} min
        Avaliação: ${f.avaliacao ?? "Não avaliado"}`);
            });
        }
        menu();
        });

      case "4":
        rl.question("Digite o título para remover: ", (titulo) => {
          catalogo.remover(titulo);
          menu();
        });
        break;

      case "5":
        catalogo.listar();
        menu();
        break;

      case "6":
        console.log("Encerrando...");
        rl.close();
        break;

      default:
        console.log("Opção inválida!");
        menu();
    }
  });
  function adicionarFilme(): void { 
    rl.question("Título: ", (titulo) => { 
    rl.question("Ano: ", (ano_lancamento) => {
    rl.question("Gênero: ", (genero) => { 
    rl.question("Duração (min): ", (duracao_min) => { 
    rl.question("Avaliação (0-10, opcional): ", (avaliacao) => { 
    const filme: Filme = { titulo, ano_lancamento: Number(ano_lancamento), genero, duracao_min: Number(duracao_min), avaliacao: avaliacao ? Number(avaliacao) : undefined }; 
    catalogo.adicionar(filme); menu(); 
}); 
}); 
}); 
}); 
}); 
} 
  }

menu();
