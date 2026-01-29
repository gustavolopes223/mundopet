import dayjs from "dayjs"
import { openingHours } from "../utils/opening-hours.js"

const hours = document.getElementById("hours-select")
 
export function hoursLoad(date, dailySchedules) {
    hours.innerHTML = "<option hidden>00:00</option>"

    const unavaiableHours = dailySchedules.map(schedule => dayjs(schedule.when).format("HH:mm"))

    const opening = openingHours.map(hour => {
        const [scheduleHour] = hour.split(":")
        const isHourPast = dayjs(date).add(scheduleHour, "hour").isBefore(dayjs())

        const avaiable = unavaiableHours.includes(hour) || isHourPast

        return{
            hour,
            avaiable,
        }
    })

    opening.forEach(({ hour, avaiable }) => {{
        const option = document.createElement("option")
        option.disabled = avaiable
        option.value = hour
        option.textContent = hour

        hours.append(option)
    }})
}