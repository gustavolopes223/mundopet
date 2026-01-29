import dayjs from "dayjs"

const periodMorning = document.getElementById("morning") 
const periodAfternoon = document.getElementById("afternoon")
const periodNight = document.getElementById("night") 

export function schedulesShow( dailySchedules ) {
    try {
        // Limpa todas as listas
        periodMorning.innerHTML = ""
        periodAfternoon.innerHTML = ""
        periodNight.innerHTML = ""

        // Renderiza os agendamentos por período.
        dailySchedules.forEach((schedule) => {
            const item = document.createElement("li")
            item.classList.add("schedule-period")
            
            // Adiciona o ID do agendamento.
            item.setAttribute("data-id", schedule.id)
            
            item.innerHTML = `
            <div class="hour">
                <span>${dayjs(schedule.when).format("HH:mm")}</span>
                <p>${schedule.pet} 
                <strong>/${schedule.name}</strong>
                </p>
            </div>
            <div class="services">
                <strong>${schedule.services}</strong>
            </div>
            <div class="remove">
                <a class="remove-schedules">Remover agendamento</a>
            </div>
            `
            const hour = dayjs(schedule.when).hour()

            if(hour <= 12) {
                periodMorning.appendChild(item)
            } else if(hour > 13 && hour < 18) {
                periodAfternoon.appendChild(item)
            } else {
                periodNight.appendChild(item)
            }
        })

    } catch (error) {
        console.log(error)
        alert("Error ao exibir os agendamentos.")
    }
    
}