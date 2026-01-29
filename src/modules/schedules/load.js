import { schedulesShow } from "./show.js"
import { scheduleFechByDay } from "../services/fech-by-day.js"
import { hoursLoad } from "../form/hour-load.js"

const selectDate = document.getElementById("date-select")

export async function schedulesDay() {
    // Obtém a data do input
    const date = selectDate.value

    // Busca na API os agendamentos do dia.
    const dailySchedules = await scheduleFechByDay(date)
    
    // Exibe os agendamentos.
    schedulesShow( dailySchedules )

    // Exibe os horarios disponiveis.
    hoursLoad(selectDate, dailySchedules)
}


