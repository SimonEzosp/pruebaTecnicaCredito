import { handleCredit } from "./handlers/credit";

export default {
	async fetch(request:Request):Promise<Response>{
		const url = new URL(request.url);
		if( url.pathname === "/api/credit/process" && request.method === "POST"){
			return handleCredit(request)
		}
		return new Response(
			JSON.stringify({error: "not found"}),
			{
				status:404,
				headers:{ "Content-Type": "application/json" }
			}
		)
	}

};