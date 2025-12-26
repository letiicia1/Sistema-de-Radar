export interface Equipamento {
    id?: number;          
    codigo?: number;           
    faixa: string;
    tipo: string;
    ativo: boolean;        
    local: string;
    marca: string;
    modelo: string;
    velocidadeLimite: number;
    dataAfericao: string | Date; 
    lacre: string;
    dataRegistroInmetro: string | Date;
    numeroInmetro: string;
    integradorId: number;
    municipioId: number;

    integrador?: {
        id: number;
        nome: string;
    };
}