import { apiConfig } from "./api-config.js";

export async function scheduleCancel({id}) {
    try {
        await fetch(`${apiConfig.baseURL}/schedules/${id}`, {
            method: "DELETE",
        })

        alert("O agendamento foi removido com sucesso!")
    } catch (error) {
        console.log(error)
        alert("Não foi possível remover o agendamento. Tente novamente!")
    }
}