import { useState } from "react";

import { Button } from "~/components/ui/button";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "~/components/ui/collapsible";
import  {IconComponent, IconName} from "~/components/ui/icon";
import { Card, CardContent } from "~/components/ui/card";
import  DialogPOS from "~/components/ui/pos/DialogPos";
import { Input } from "~/components/ui/input";
import SelectItems from "~/components/ui/admin/SelectItems";
import { AlertaVentas } from "~/components/ui/ventas/alertaVentas";

type Props = {
    id?: string | number,
    type?: IconName,
    textTitle?: string,
    textHour?: string,
    textDate?: string,
    textClient?: string,
    products?: any[],
    textTotal?: string
    productData?: {
        id: string;
        name: string;
    }[];
}

export default function CardCollapsoble({ id, type, textTitle, textHour, textDate, textClient, products, textTotal, productData }: Props) {
    const [ open , setOpen] = useState<boolean>()  

    const isCash = type === "Cash";

    return (
        <li className="overflow-hidden rounded-2xl border border-border bg-card">
                <Collapsible 
                    open={open} 
                    onOpenChange={setOpen} 
                    className="rounded-md data-[state=open]:bg-muted p-1">
                    <CollapsibleTrigger asChild>
                        <Button variant="ghost" className="flex w-full items-center gap-3 p-3 text-left group mt-1.5">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent">
                                <IconComponent value={isCash ? "Cash" : "Card"} />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-card-foreground">
                                    {textTitle} #{id}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {textHour}. 
                                </p>
                            </div>
                            <span className="text-sm font-bold tabular-nums text-card-foreground">
                                {textTotal}
                            </span>
                            
                            <IconComponent value="flecha" className="ml-auto group-data-[state=open]:rotate-180" />
                                </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="flex flex-col items-start gap-2 p-2.5 pt-0 text-sm mt-3">
                        <p>Fecha: {textDate}</p>
                        <p>Cliente: {textClient}</p>
                        <p>Productos:</p>
                        <ul className="list-disc pl-5 w-full">
                            {products?.map((product, index) => (
                                <li key={index}>
                                    <div className="flex flex-auto justify-between gap-3 w-full max-w-screen-sm mt-2">
                                        {product.cantity}x {product.name} - ${product.price.toFixed(2)}
                                    <DialogPOS 
                                        productData={productData}
                                        textButton="Editar" 
                                        titleDialog="Editar la venta" descriptionDialog="Introduce los datos del producto y la cantidad que desea modificar." 
                                        children={
                                            
                                            <form className="grid grid-cols-2 items-center gap-4">
                                                <p className="text-sm">Producto anterior</p>
                                                <Input className="col-span-3" id="name" placeholder="Producto anteriror"
                                                value={product.name}
                                                disabled/>
                                                <p className="text-sm w-full">Producto nuevo (si aplica, si no dejarlo vacío)</p>
                                                <SelectItems
                                                    name="Productos"
                                                    className="w-full col-span-3" 
                                                    placeHolder="Nuevo producto"
                                                    data={productData}
                                                />
                                                <p className="text-sm">Cantidad</p>
                                                <Input className="col-span-3" id="cantidad" placeholder="Cantidad"
                                                defaultValue={product.cantity}
                                                />
                                                <Input className="col-span-3" id="new_pos" placeholder="Introduce el nuevo producto"  
                                                />
                                                
                                            </form>}
                                    />
                                    </div>
                                    
                                </li>
                            ))}
                        </ul>
                        <p>Total: {textTotal}</p>

                        <AlertaVentas 
                        textButton="Eliminar Venta"
                        TitleDialog="Eliminar venta" DescriptionDialog="¿Estás seguro de eliminar esta venta? Esta acción no se puede deshacer." />
                    </CollapsibleContent>
                </Collapsible>
        
        </li>
    )
}