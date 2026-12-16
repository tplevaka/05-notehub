import type { ComponentType } from "react";
import ReactPaginateModule from "react-paginate";
import type { ReactPaginateProps } from "react-paginate";

type ModuleWithDefault<T> = { default: T };
const ReactPaginate =
  (
    ReactPaginateModule as unknown as Partial<
      ModuleWithDefault<ComponentType<ReactPaginateProps>>
    >
  ).default ?? ReactPaginateModule;
import css from "./Pagination.module.css";
interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}
export default function Pagination({
  page,
  pageCount,
  onPageChange,
}: PaginationProps) {
  return (
    <ReactPaginate
      pageCount={pageCount}
      forcePage={page - 1}
      onPageChange={({ selected }) => onPageChange(selected + 1)}
      previousLabel="‹"
      nextLabel="›"
      containerClassName={css.pagination}
      activeClassName={css.active}
      renderOnZeroPageCount={null}
    />
  );
}
