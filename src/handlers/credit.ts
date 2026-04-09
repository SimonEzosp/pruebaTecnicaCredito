import {validarDNI, validarMonto} from "../utils/validators"
import {Score, simularError, calcularScore} from "../services/scoring"
import { CreditRequest,CreditResponse } from "../interface/creditInterface"
import { match } from "node:assert";
import { resolve } from "node:dns";

export async function handleCredit(request: Request): Promise<Response> {
    const body = await request.json() as CreditRequest;
    const { ticketId, dni, monto, callbackUrl } = body;
    if (!validarDNI(dni.toString())) {
        return new Response(
            JSON.stringify({error: "DNI debe ser numer0"}),
            {
                status: 400,
                headers:{ "Content-Type": "application/json" }
            }
    )};

    if (!validarMonto(monto)) {
        return new Response (
            JSON.stringify({error: "El monto no puede ser menor a 0"}),
            {
                status: 400,
                headers:{"Content-Type": "application/json" }
            }
        )
    };
    if(simularError()){
        return new Response(
            JSON.stringify({error:"error en el sistema"}),
            {
                status:500,
                headers:{"Content-Type": "application/json" }
            }
        )
    }
    const esperar = Math.floor(Math.random()*(10000 - 6000 + 1)) + 6000;
    await new Promise ( resolve => setTimeout(resolve, esperar))
    const riskScore = calcularScore(dni, monto);
    const estado = Score(riskScore)
    console.log(`[Flow] TicketId: ${ticketId} | DNI: ${dni} | Monto: ${monto} | Score: ${riskScore} | Status: ${estado}`);

    return new Response(
        JSON.stringify({
            ticketId:ticketId,
            score: riskScore,
            finalStatus: estado
        }),
        {
            status:200,
            headers: { "Content-Type": "application/json" }
        }
    )
}