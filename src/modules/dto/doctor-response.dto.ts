export interface DoctorClinicResponse {
  id: string;
  name: string;
}

export interface DoctorServiceResponse {
  id: string;
  name: string;
}

export interface DoctorResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;

  clinics: DoctorClinicResponse[];
  services: DoctorServiceResponse[];
}

export type DoctorsResponse = DoctorResponse[];
