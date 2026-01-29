import dayjs from "dayjs";
import { apiConfig } from "../services/api-config.js";

export async function scheduleFechByDay( date ) {
    try {
        // Requisita os dados do agendamento
        const response = await fetch(`${apiConfig.baseURL}/schedules`)

        const data = await response.json()

        const dailySchedules = data.filter((schedule) => 
        dayjs(date).isSame(schedule.date, "day"))

        return dailySchedules
    } catch (error) {
        console.log(error)
        alert("Não foi possível buscar os agendamentos do dia selecionado.")
    }
}