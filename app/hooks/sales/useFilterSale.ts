import { useState } from "react";
import { useMemo } from "react";

type Product = {
    name: string;
    cantity: number;
    price: number;
}

type Sale = {
    id: string;
    client: string;
    date: string;
    total: number;
    products: Product[];
    cancelled: boolean;
    type: any;
}

const useFilterSales = (sales: Sale[]) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDate, setSelectedDate] = useState<Date>();

    const filteredSales = useMemo(() => {
        const search = searchTerm.toLowerCase();
        const formattedDate = selectedDate?.toISOString().split("T")[0];

        

        return sales.filter((sale) =>
            {const matchesSearch =
                sale.id.toString().includes(search) ||
                sale.client.toLowerCase().includes(search) ||
                sale.date.toLowerCase().includes(search) ||
                sale.products.some(product =>
                    product.name.toLowerCase().includes(search)
                ) ||
                sale.cancelled.toString().includes(search) ||
                sale.type.toLowerCase().includes(search) ||
                sale.total.toString().includes(search);

            const matchesDate =!selectedDate || sale.date === formattedDate;

            return matchesSearch && matchesDate;

            } 
        );

        

    }, [sales, searchTerm, selectedDate]);

    return {
        searchTerm,
        setSearchTerm,
        selectedDate,
        setSelectedDate,
        filteredSales,
    };
}

export default useFilterSales;