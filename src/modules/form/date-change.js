import { schedulesDay } from "../schedules/load.js"

const selectDate = document.getElementById("date-select")

// Recarrega a lista de agendamentos quando o input de data mudar.
selectDate.onchange = () => schedulesDay() 