import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "~/components/ui/tooltip"

type Props = {
    element: React.ReactElement;
    text?: string;
    classname?: string;
}

export default function TooltipInfo({ element, text , classname} : Props) {
    return (
        <TooltipProvider >
            <Tooltip >
                <TooltipTrigger asChild className={classname}>
                    <p>
                        {element}
                    </p>
                </TooltipTrigger>
                <TooltipContent>
                    <p>
                        {text}
                    </p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}