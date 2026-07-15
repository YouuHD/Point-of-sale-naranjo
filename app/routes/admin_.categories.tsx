import { Input } from "~/components/ui/input"
import { Link, useLoaderData } from "@remix-run/react";
import { Button } from "~/components/ui/button"
import TableCategories from "~/components/ui/admin/categories/TableCategories"
import TooltipInfo from "~/components/ui/general/TooltipInfo";
import { useState, useEffect } from "react";
import prisma from "../../prisma/prisma"

import useFilterCategories from "~/hooks/categories/useFilterCategory";

import { RiAddLine, RiCornerDownLeftFill, RiDashboardHorizontalLine } from "react-icons/ri";
import { PaginationSale } from "~/components/ui/ventas/paginationSale";

export const loader = async () => {
    const categories = await prisma.category.findMany()
    
    return {
        categories
    }
}

export default function Categories() {

    const { categories } = useLoaderData<typeof loader>();
    const { searchTerm, setSearchTerm, filteredCategory } = useFilterCategories(categories)

    //paginación
    const [paginaActual, setPaginaActual] = useState(1);
    const categoriaPaginas = 6;
        
    useEffect(() => {
        setPaginaActual(1);
    }, [searchTerm]);
        
    const indiceInicial = (paginaActual -1 ) * categoriaPaginas;
    const indiceFinal = indiceInicial + categoriaPaginas;
        
    const categoriaActual = filteredCategory.slice(indiceInicial, indiceFinal);
        
    const totalPaginas = Math.ceil(
        filteredCategory.length / categoriaPaginas
    )

    return (
        <div className="items-center justify-start w-full space-y-4">
            <div className="m-3 space-y-4">
                <h1 className="flex flex-row items-end mb-3 text-2xl text-[#252525] dark:text-white">
                    <RiDashboardHorizontalLine className="text-[#5a6e8a] mr-1 w-10 h-10" />
                    Categorias
                </h1>
                <div className="flex flex-row w-full items-center space-x-2">
                    <Input 
                        className="w-96" 
                        placeholder="Buscar categoria" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Link to="/createCategory">
                        <TooltipInfo
                            element={
                                <Button className="bg-[#3f4d65] hover:bg-[#5a6e8a]">
                                    <RiAddLine className="w-5 h-5 mr-1" />
                                    Crear categoria
                                </Button>
                            }
                            text="Este boton te llevara al apartado donde podras crear a tus productos"
                        />
                    </Link>
                    <Link to="/admin">
                        <TooltipInfo
                            element={
                                <Button className="flex flex-row bg-[#5a6e8a] hover:bg-[#4d5f7c]">
                                    <RiCornerDownLeftFill className="w-5 h-5 mr-1" />
                                    Regresar
                                </Button>
                            }
                            text="Este boton te llevara de regreso al menu anterior en administracion"
                        />
                    </Link>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <TableCategories data={categoriaActual} />
                </div>
                {totalPaginas > 1 && (
                    <section id="Paginacion" className="mt-6">
                    <PaginationSale 
                        currentPage={paginaActual} 
                        totalPages={totalPaginas}
                        onPageChange={setPaginaActual}/>
                    </section>
                )}                
            </div>

        </div>
    );
}