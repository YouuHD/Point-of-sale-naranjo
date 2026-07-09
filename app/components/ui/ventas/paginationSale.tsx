import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "~/components/ui/pagination"

type Props = {
    currentPage: number,
    totalPages : number,
    onPageChange :  (page: number) => void;
}

export function PaginationSale({
    currentPage,
    totalPages,
    onPageChange
}: Props) {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious onClick={() => {
            if(currentPage > 1){
                onPageChange(currentPage -1);
            }
          }} />
        </PaginationItem>

        {Array.from({ length: totalPages }, (_, index) => (
            <PaginationItem key={index}>
                <PaginationLink
                    isActive={currentPage === index + 1}
                    onClick={() => onPageChange(index + 1)}
                >
                    {index + 1}
                </PaginationLink>
            </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext onClick={() => {
            if (currentPage < totalPages) {
                onPageChange(currentPage + 1);
            }
        }} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
