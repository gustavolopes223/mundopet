import { schedulesDay } from "./load.js";
import { scheduleCancel } from "../services/schedule-cancel.js";
import dayjs from "dayjs";
import { scheduleNew } from "../services/schedule-new.js"


const periods = document.querySelectorAll("ul")

// Gera evento de click para cada lista (manhã, tarde, noite)
periods.forEach((periods) => {
    // Captura o evento de click na lista.
    periods.addEventListener("click", async(event) =>{
        if(event.target.classList.contains("remove-schedules")) {
            // Obtem a li pai do elemento clicado.
            const item = event.target.closest("div")

            // Pega o ID do agendamento para remover.
            const {id} = item.id
            
            // Confirma que o ID foi selecionado.
            if({id}) {
                // Confirma se o usuario quer remover o agendamento 
                const isConfirm = confirm("Deseja remover esse agendamento?")

                if(isConfirm) {
                    // Faz a requisição na API para remover.
                    await scheduleCancel( {id} )

                    // Recarrega os agendamentos.
                    schedulesDay()
                }
            }
        }
    })
})