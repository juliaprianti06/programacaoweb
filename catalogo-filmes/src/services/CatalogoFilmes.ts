import {Filme} from "../models/filme"

export class CatalogoFilmes{
    private filme : Filme[] = [];


    adicionar(filme: Filme): void{
        if(filme.avaliacao !== undefined && (filme.avaliacao < 0 || filme.avaliacao > 10)){
            console.log("A avaliação deve ser entre 0 e 10")
            return;
        }
        this.filme.push(filme);
        console.log("Filme adicionado com sucesso");
    };

    listar(): void {
    if (this.filme.length === 0) {
        console.log("Nenhum filme cadastrado");
        return;
    }

    this.filme.forEach((f, index) => {
        console.log(`${index + 1}. ${f.titulo} - ${f.ano_lancamento}
        Gênero: ${f.genero}
        Duração: ${f.duracao_min} minutos
        Avaliação: ${f.avaliacao ?? "Não avaliado"}`);
            });
        }
    buscarTitulo(titulo:string): Filme[]{
        return this.filme.filter(f =>
            f.titulo.toLowerCase().includes(titulo.toLowerCase())
    )};

    buscarGenero(genero:string): Filme[]{
        return this.filme.filter(f =>
            f.genero.toLowerCase() == genero.toLowerCase()
    )};

    remover(titulo:string): void{
        const array = this.filme.length
        this.filme = this.filme.filter(f =>
            f.titulo.toLowerCase() !== titulo.toLowerCase()
        );

        if(this.filme.length < array){
            console.log("Filme removido com sucesso!")
        }
        else{
            console.log("Não foi possível remover esse filme :(")
        }
    }
}


