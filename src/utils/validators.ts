import { json } from "node:stream/consumers";

export function validarDNI(dni:string): boolean{
    return /^\d+$/.test(dni);
}

export function validarMonto(monto:number): boolean{
    if(monto < 0){
        return false
    }
    return true
}