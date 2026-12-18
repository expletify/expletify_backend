export class PaginationResponse<T> {
  currentPage!: number;
  pageSize!: number;
  totalItems!: number;
  totalPages: number;
  data!: T[];

  constructor(currentPage: number, pageSize: number, totalItems: number, totalPages: number, data: T[]) {
    this.currentPage = currentPage;
    this.pageSize = pageSize;
    this.totalItems = totalItems;
    this.totalPages = totalPages;
    this.data = data;
  }
}
