interface Meta {
  itemsPerPage: number;
  totalItems: number;
  currentPage: number;
  totalPages: number;
  sortBy: any;
  search: any[];
  filter?: {
    [column: string]: string | string[];
  };
}

interface Links {
  first?: string;
  previous?: string;
  current: string;
  next?: string;
  last?: string;
}

export interface Paginated<T> {
  data: T[];
  meta: Meta;
  links: Links;
}

export interface PaginateQuery {
    page?: number
    limit?: number
    sortBy?: [string, string][]
    searchBy?: string[]
    search?: string
    filter?: { [column: string]: string | string[] }
    select?: string[]
    path: string
}
