import { Button } from "~/components/ui/button"
import { Calendar } from "~/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover"
import { useState } from "react"
import  {IconComponent, IconName} from "~/components/ui/icon";
import { format } from "date-fns"

type DatePickerProps = {
  date?: Date;
  onDateChange: (date: Date | undefined) => void;
};


export default function DatePicker({date, onDateChange,} : DatePickerProps) {
    //const [date, setDate] = useState<Date | undefined>(new Date())
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline">Selecciona una fecha</Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                {/* <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                defaultMonth={date}
                /> */}
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={onDateChange}
                    defaultMonth={date}
                />
            </PopoverContent>
        </Popover>
    )
}