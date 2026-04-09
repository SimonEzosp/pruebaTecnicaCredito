
export function Score(score:number): string{
    let estado:string;
    if(score >= 70){
        estado ="Aprobado";
    }
    else if (score >= 40){
        estado = "Observado"
    }
    else{
        estado = "Rechazado"
    }
    return estado;
}

export function simularError():boolean{
    let errSimulado:number = Math.random();
    if( errSimulado < 0.01){
        return true
    }
    return false
}

export function calcularScore(dni: string, monto:number): number{
    let score:number = 100;
    console.log(`DNI recibido: ${dni} | longitud: ${dni.toString().length}`);
    if(dni.length > 8){
        return 100;
    }
    if(monto > 50000){
        score -=40
    }
    if(dni.split("").map(Number).reduce((acc, current)=> acc + current,0) % 2 === 0){
        score -= 20
    }
    const aleatorio = Math.floor(Math.random() * 21) - 10;
    score += aleatorio;
    return Math.min(100, Math.max(0, score));
}