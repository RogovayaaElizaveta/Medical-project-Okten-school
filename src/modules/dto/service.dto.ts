// body для створення послуги
export interface CreateServiceDto {
  name: string;
}

// query для списку послуг
export interface GetServicesQueryDto {
  search?: string;
  sort?: 'name';
  order?: 'asc' | 'desc';
}
