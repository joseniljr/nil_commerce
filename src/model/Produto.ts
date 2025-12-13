import { Almoxarifado } from "./Almoxarifado";

export class Produto extends Almoxarifado {
    private _estoque: number

    constructor(id: number, nome: string, preco: number, estoque: number){
        super(id, nome, preco)
    this._estoque = estoque
   }

   public get estoque() {
        return this._estoque;
    }

    public set estoque(estoque: number) {
        this._estoque = estoque
}

public override visualizar(): void {
    super.visualizar();
    console.log("Estoque: " + this._estoque);
    console.log("=======================================\n");
}
    }


