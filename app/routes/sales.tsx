import type { MetaFunction } from "@remix-run/node";
import { useState } from "react";
import { Fragment } from "react/jsx-runtime";
import { Button } from "~/components/ui/button";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "~/components/ui/collapsible";
import { Input } from "~/components/ui/input";
import MainLayout from "~/components/ui/Layouts/mainLayout";
import  {IconComponent, IconName} from "~/components/ui/icon";
import CardCollapsoble from "~/components/ui/ventas/CardCollapsoble";
import  prisma  from "prisma/prisma";
import DatePicker from "~/components/ui/ventas/DatePicker";
import { PaginationSale } from "~/components/ui/ventas/paginationSale";
import { Card } from "~/components/ui/card";
import CardPOS from "~/components/ui/pos/cardPos";
import useFilterSale from "~/hooks/sales/useFilterSale";

export const meta: MetaFunction = () => {
  return [
    { title: "Ventas" },
    { name: "description", content: "Aquí puedes revisar las ventas hechas." },
  ];
};

export const loader = async () => {
    const productsAndCategories = await prisma.product.findMany({
        include: {
            category: true,
        },
    });
    const barcode_and_name = productsAndCategories.map(product => ({
        id: product.id,
        name: product.name
    }))
    
    return {
        products: productsAndCategories,
        productData: barcode_and_name
    }
    
}
//Ejemplo de venta con un JSON
export const ventasJSON = [
  {
    id: "00001",
    client: "John Doe",
    date: "2026-07-06",
    total: 100,
    products: [
      { name: "Coca Cola", cantity: 2, price: 20 },
      { name: "Producto 2", cantity: 2, price: 30 },
    ],
    cancelled: false,
    type: "Cash"
  },
  {
    id: "00002",
    client: "Jane Smith",
    date: "2026-07-06",
    total: 80,
    products: [
      { name: "Pepsi", cantity: 1, price: 20 },
      { name: "Sabritas", cantity: 3, price: 20 },
    ],
    cancelled: false,
    type: "Card"
  },

  {
    id: "00003",
    client: "Bob Johnson",
    date: "2026-07-06",
    total: 50,
    products: [
      { name: "Pepsi", cantity: 1, price: 20 },
      { name: "Sabritas", cantity: 3, price: 20 },
    ],
    cancelled: false,
    type: "Cash"
  },
  {
    id: "00004",
    client: "Alice Williams",
    date: "2026-07-06",
    total: 50,
    products: [
      { name: "Pepsi", cantity: 1, price: 20 },
      { name: "Sabritas", cantity: 3, price: 20 },
    ],
    cancelled: false,
    type: "Card"
  },
  {
    id: "00005",
    client: "Alice Williams",
    date: "2026-07-06",
    total: 50,
    products: [
      { name: "Pepsi", cantity: 1, price: 20 },
      { name: "Sabritas", cantity: 3, price: 20 },
    ],
    cancelled: false,
    type: "Card"
  },
  {
    id: "00006",
    client: "Alice Williams",
    date: "2026-07-07",
    total: 50,
    products: [
      { name: "Pepsi", cantity: 1, price: 20 },
      { name: "Sabritas", cantity: 3, price: 20 },
    ],
    cancelled: false,
    type: "Card"
  },
  {
    id: "00007",
    client: "Alice Williams",
    date: "2026-07-07",
    total: 50,
    products: [
      { name: "Pepsi", cantity: 1, price: 20 },
      { name: "Sabritas", cantity: 3, price: 20 },
    ],
    cancelled: false,
    type: "Card"
  },
  {
    id: "00008",
    client: "Alice Williams",
    date: "2026-07-07",
    total: 50,
    products: [
      { name: "Pepsi", cantity: 1, price: 20 },
      { name: "Sabritas", cantity: 3, price: 20 },
    ],
    cancelled: false,
    type: "Card"
  },
];

type ProductSale = {
  name: string;
  cantity: number;
  price: number;
};

type Sale = {
  id: string;
  client: string;
  date: string;
  total: number;
  products: ProductSale[];
  cancelled: boolean;
  type: any;
};

export default function Index() {  
    const [ventas, setVentas] = useState<Sale[]>(ventasJSON);
    //Con prisma 
    //const { ventas } = useLoaderData<typeof loader>();
    
    const cantidadVentas = ventas.length;
    const cantidadArticulosVendidos = ventas.reduce((total, venta) => {
        return (
            total +
            venta.products.reduce((suma,producto) => suma+ producto.cantity, 0)
        );
    },0)

    const dineroTotal = ventas.reduce((total, venta) => total + venta.total, 0);

    //Busqueda
    const {
      searchTerm,
      setSearchTerm,
      selectedDate,
      setSelectedDate,
      filteredSales,
  } = useFilterSale(ventas);

    //Paginación
    const [paginaActual, setPaginaActual] = useState(1);

    const ventasPorPagina = 4;

    const indiceInicial = (paginaActual - 1) * ventasPorPagina;
    const indiceFinal = indiceInicial + ventasPorPagina;

    const ventasActuales = filteredSales.slice(indiceInicial, indiceFinal);
    
    const totalPaginas = Math.ceil(
        filteredSales.length / ventasPorPagina
    );


  return (
    <MainLayout className="flex flex-col bg-[#f6f6f6] dark:bg-[#252525]" as="main" Header={<Fragment></Fragment>}>
        <div className="w-full p-5">
            <section id="Estadisticas" className="grid grid-cols-3 gap-3 "> 
                <CardPOS
                    id="ventas"
                    className="mx-auto w-full max-w-screen-sm mt-5"
                    textTitle="Ventas"
                    textDescription={`${cantidadVentas} ventas realizadas`}
                    texContent=""
                    textFooter=""
                    iconContent={<IconComponent value="Cash" />}

                />
                <CardPOS
                    id="articulos"
                    className="mx-auto w-full max-w-screen-sm mt-5"
                    textTitle="Cantidad vendida de artículos"
                    textDescription={`${cantidadArticulosVendidos} artículos vendidos`}
                    texContent=""
                    textFooter=""
                    iconContent={<IconComponent value="Cash" />}

                />
                <CardPOS
                    id="Total"
                    className="mx-auto w-full max-w-screen-sm mt-5"
                    textTitle="Dinero total recaudado"
                    textDescription={`$${dineroTotal} MXN`}
                    texContent=""
                    textFooter=""
                    iconContent={<IconComponent value="Cash" />}

                />
            </section>
            <section id="Busqueda" className="flex flex-auto justify-between gap-3 w-full max-w-screen-sm mt-5">
                <Input
                    className="max-w-screen-sm mb-4 " placeholder="Ingresa número de venta para buscar" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <DatePicker 
                  date={selectedDate}
                  onDateChange={setSelectedDate}
                />
            </section>
            <ul className="flex flex-col gap-2 mt-5">
                {/* Hacer busqueda para la base de datos */}
                {ventasActuales.map((venta) => (
                    <CardCollapsoble 
                        key={venta.id}
                        id={venta.id}
                        textTitle="Venta"
                        textDate={venta.date}
                        textClient={venta.client}
                        products={venta.products}
                        textTotal={`$${venta.total.toFixed(2)}`}
                        type={venta.type}
                        textHour="10:30 AM"
                    />
                )
                )}
                
            </ul>
            <section id="Paginacion" className="mt-6">
                <PaginationSale 
                    currentPage={paginaActual} 
                    totalPages={totalPaginas}
                    onPageChange={setPaginaActual}/>
            </section>
            
            {/* <div className="flex h-full w-full items-center justify-center">
                <h1 className="text-2xl font-bold">Aquí puedes revisar las ventas hechas.</h1>
            </div> */}
        </div>
        
    </MainLayout>
    
  );
}