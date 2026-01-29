import dayjs from "dayjs";
import { scheduleNew } from "./services/schedule-new.js";
import { schedulesDay } from "./schedules/load.js"

const form = document.querySelector("form")
const selectedDate = document.getElementById("date-select")
const hours = document.getElementById("hours-select")
const clientName = document.getElementById("name")
const petName = document.getElementById("pet-name")

// Carrega a data atual e define a data minima como sendo a data atual.
selectedDate.value = dayjs(new Date()).format("YYYY-MM-DD")
selectedDate.min = dayjs(new Date()).format("YYYY-MM-DD")

form.onsubmit = async(event) => {
    

    try {
        // Gera um id
        const id = new Date().getTime().toString()

        // Recupera o nome do cliente
        const name = clientName.value.trim()

        // Recupera o nome do pet
        const pet = petName.value.trim()

        // Recupera o telefone do cliente.
        const phoneNumber = document.getElementById("phone")
        const phone = phoneNumber.value.trim()

        // Recupera o serviço a ser feito.
        const descriptionService = document.getElementById("description")
        const services = descriptionService.value

        // Recupera a data do agendamento.
        const dateSchedule = document.getElementById("schedule-date")
        const date = dateSchedule.value

        // Recupera o horario selecionado.
        const hourSelected = hours.value
        const [hour] = hourSelected.split(":");
        const when = dayjs(dateSchedule.value).add(hour, "hour")

        // Envia os dados do agendamento para API.
        await scheduleNew({id,
             name, 
             pet, 
             phone, 
             services, 
             date, 
             when,
            })

        // Recarrega os agendamentos.
        await schedulesDay()
    } catch (error) {
        console.log(error)
        alert("Não foi possível realizar o agendamento.")
    }
}