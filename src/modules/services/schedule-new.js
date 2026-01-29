import { apiConfig } from "./api-config.js";

export async function scheduleNew({id, name, pet, phone, services, date, }) {
    try {
        // Faz a requisição para envio dos dados do agendamento.
        await fetch(`${apiConfig.baseURL}/schedules`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({id, name, pet, phone, services, date, })
        })
    } catch (error) {
        console.log(error)
        alert("Não foi possível realizar o agendamento. Tente novamente mais tarde.")
    }
}