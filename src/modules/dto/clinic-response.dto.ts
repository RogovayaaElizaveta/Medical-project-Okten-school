export interface ClinicServiceResponse {
  id: string;
  name: string;
}

export interface ClinicResponse {
  id: string;
  name: string;
  services: ClinicServiceResponse[];
}

export type ClinicsResponse = ClinicResponse[];

export interface ClinicCreateResponse {
  id: string;
  name: string;
}
